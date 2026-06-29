import crypto from 'node:crypto'

const TOKEN_TTL_MS = 7 * 24 * 60 * 60 * 1000

const base64Url = (value) =>
  Buffer.from(JSON.stringify(value)).toString('base64url')

const sign = (data, secret) =>
  crypto.createHmac('sha256', secret).update(data).digest('base64url')

const getSecret = () => {
  const secret = process.env.JWT_SECRET || process.env.TOKEN_SECRET

  if (!secret) {
    throw new Error('JWT_SECRET is missing in environment variables')
  }

  return secret
}

export const createToken = (user) => {
  const header = base64Url({ alg: 'HS256', typ: 'JWT' })
  const payload = base64Url({
    id: user._id.toString(),
    exp: Date.now() + TOKEN_TTL_MS,
  })
  const data = `${header}.${payload}`

  return `${data}.${sign(data, getSecret())}`
}

export const verifyToken = (token) => {
  const [header, payload, signature] = token.split('.')

  if (!header || !payload || !signature) {
    throw new Error('Invalid token')
  }

  const data = `${header}.${payload}`
  const expectedSignature = sign(data, getSecret())
  const signatureBuffer = Buffer.from(signature)
  const expectedBuffer = Buffer.from(expectedSignature)

  if (
    signatureBuffer.length !== expectedBuffer.length ||
    !crypto.timingSafeEqual(signatureBuffer, expectedBuffer)
  ) {
    throw new Error('Invalid token')
  }

  const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString())

  if (!decoded.exp || decoded.exp < Date.now()) {
    throw new Error('Token expired')
  }

  return decoded
}
