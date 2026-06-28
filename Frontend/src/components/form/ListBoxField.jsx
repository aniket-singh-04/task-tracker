import { Listbox, ListboxButton, ListboxOption, ListboxOptions } from '@headlessui/react'
import { FiChevronDown, FiCheck } from 'react-icons/fi'
import clsx from 'clsx'

export default function ListBoxField({ label, value, onChange, options }) {
  const selected = options.find((o) => o.value === value)

  return (
    <div className="w-full min-w-0">
      <label className="field-label mb-1.5 block">
        {label}
      </label>

      <Listbox value={value} onChange={(v) => onChange(v)}>
        <div className="relative">
          <ListboxButton className="form-control flex w-full min-w-0 items-center justify-between gap-3 text-left">
            <span className="min-w-0 truncate">{selected?.label}</span>
            <FiChevronDown className="shrink-0 text-slate-500" />
          </ListboxButton>

          <ListboxOptions className="relative z-20 mt-2 max-h-56 w-full overflow-y-auto rounded-xl border border-slate-200 bg-white p-1 shadow-xl shadow-slate-200/60 sm:absolute">
            {options.map((opt) => (
              <ListboxOption
                key={opt.value}
                value={opt.value}
                className={({ active }) =>
                  clsx(
                    'flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm',
                    active ? 'bg-indigo-50 text-indigo-700' : 'text-slate-700',
                  )
                }
              >
                {({ selected }) => (
                  <>
                    <span className="min-w-0 wrap-break-word">{opt.label}</span>
                    {selected && <FiCheck className="shrink-0 text-indigo-600" />}
                  </>
                )}
              </ListboxOption>
            ))}
          </ListboxOptions>
        </div>
      </Listbox>
    </div>
  )
}
