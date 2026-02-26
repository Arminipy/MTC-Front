// import { useId, useRef } from 'react';
// import * as Label from '@radix-ui/react-label';
// import { cn } from '@/lib/utils';
// import { FieldError } from './fieldError';

// type InputProps = Omit<React.ComponentProps<'input'>, 'children'> & {
//   label: string;
//   icon?: React.ReactNode;
//   errors?: string[];
//   children?: (props: {
//     className: string;
//     ref: React.RefObject<HTMLInputElement | null>;
//     id: string;
//     name: string;
//     placeholder: string;
//     'aria-describedby'?: string;
//   }) => React.ReactNode;
// };

// export function Input({
//   icon,
//   label,
//   errors,
//   className,
//   children,
//   id,
//   name,
//   placeholder,
//   'aria-describedby': ariaDescribedby,
//   ...props
// }: InputProps) {
//   const inputRef = useRef<HTMLInputElement>(null);
//   const generatedId = useId();
//   const inputId = id ?? name ?? generatedId;
//   const inputName = name ?? id ?? generatedId;

//   const inputProps = {
//     className:
//       'peer block w-full appearance-none pt-4 text-base placeholder:text-base placeholder:text-transparent placeholder:transition placeholder-shown:pt-0 placeholder-shown:transition-[padding-top] focus:pt-4 focus:outline-none focus:placeholder:text-ui-contrast ltr:placeholder:text-ui-contrast',
//     ref: inputRef,
//     id: inputId,
//     name: inputName,
//     placeholder: placeholder || ' ',
//     'aria-describedby': errors
//       ? `errors-${inputId} ${ariaDescribedby}`
//       : ariaDescribedby,
//     'aria-invalid': !!errors?.length,
//   };

//   return (
//     <div>
//       <div
//         className={
//           cn(
//           'relative flex h-14 min-w-0 cursor-text items-stretch justify-between rounded-lg bg-ui-subtle px-3 text-sm shadow-(--input-shadow) transition-[background-color] focus-within:outline-1 focus-within:outline-ui-contrast/80 focus-within:outline-solid hover:bg-ui has-disabled:pointer-events-none has-disabled:cursor-not-allowed has-disabled:opacity-50 has-aria-invalid:outline-1 has-aria-invalid:outline-negative',
//           className,
//   )}
//         onClick={() => {
//           inputRef.current?.focus();
//         }}
//       >
//         {children ? (
//           children(inputProps)
//         ) : (
//           <input type='text' {...inputProps} {...props} />
//         )}
//         <Label.Root
//           htmlFor={inputId}
//           className='pointer-events-none absolute top-2 right-0 z-10 mr-3 origin-top-right -translate-y-0 scale-80 transform text-sm leading-none font-medium text-txt-subtle duration-300 select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:scale-100 peer-focus:top-2 peer-focus:-translate-y-0 peer-focus:scale-80 peer-disabled:cursor-not-allowed peer-disabled:opacity-50 peer-aria-invalid:text-negative'
//         >
//           {label}
//         </Label.Root>
//         <span className='pointer-events-none ms-2 self-center pt-4 text-sm text-ui-contrast select-none peer-placeholder-shown:pt-0 peer-placeholder-shown:transition-[padding-top] peer-focus:pt-4'>
//           {icon}
//         </span>
//       </div>
//       {errors && <FieldError errors={errors} inputId={inputId} />}
//     </div>
//   );
// }
