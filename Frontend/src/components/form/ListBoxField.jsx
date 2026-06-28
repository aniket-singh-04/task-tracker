import { Listbox } from '@headlessui/react'
import { FiChevronDown, FiCheck } from 'react-icons/fi'
import clsx from 'clsx'

export default function ListBoxField({ label, value, onChange, options }) {
  const selected = options.find((o) => o.value === value)

  return (
    <div className="w-full">
      <label className="field-label mb-1.5 block">
        {label}
      </label>

      <Listbox value={value} onChange={(v) => onChange(v)}>
        <div className="relative">
          <Listbox.Button className="form-control flex w-full items-center justify-between text-left">
            <span>{selected?.label}</span>
            <FiChevronDown className="text-slate-500" />
          </Listbox.Button>

          <Listbox.Options className="absolute z-20 mt-2 w-full overflow-hidden rounded-xl border border-slate-200 bg-white p-1 shadow-xl shadow-slate-200/60">
            {options.map((opt) => (
              <Listbox.Option
                key={opt.value}
                value={opt.value}
                className={({ active }) =>
                  clsx(
                    'flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm',
                    active ? 'bg-indigo-50 text-indigo-700' : 'text-slate-700',
                  )
                }
              >
                {({ selected }) => (
                  <>
                    <span>{opt.label}</span>
                    {selected && <FiCheck className="text-indigo-600" />}
                  </>
                )}
              </Listbox.Option>
            ))}
          </Listbox.Options>
        </div>
      </Listbox>
    </div>
  )
}
