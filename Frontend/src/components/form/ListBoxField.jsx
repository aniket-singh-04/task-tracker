import { Listbox } from '@headlessui/react'
import { FiChevronDown, FiCheck } from 'react-icons/fi'
import clsx from 'clsx'

export default function ListBoxField({ label, value, onChange, options }) {
  const selected = options.find((o) => o.value === value)

  return (
    <div className="w-full">
      <label className="text-sm font-semibold text-slate-700 mb-1 block">
        {label}
      </label>

      <Listbox value={value} onChange={(v) => onChange(v)}>
        <div className="relative">
          <Listbox.Button className="w-full flex items-center justify-between rounded-xl border bg-white px-3 py-2 text-left shadow-sm">
            <span>{selected?.label}</span>
            <FiChevronDown className="text-slate-500" />
          </Listbox.Button>

          <Listbox.Options className="absolute z-10 mt-2 w-full rounded-xl bg-white shadow-lg border overflow-hidden">
            {options.map((opt) => (
              <Listbox.Option
                key={opt.value}
                value={opt.value}
                className={({ active }) =>
                  clsx(
                    'cursor-pointer px-3 py-2 flex items-center justify-between',
                    active ? 'bg-slate-100' : '',
                  )
                }
              >
                {({ selected }) => (
                  <>
                    <span>{opt.label}</span>
                    {selected && <FiCheck className="text-blue-600" />}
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