// import {
//   NumberFormatBase,
//   NumericFormatProps,
//   useNumericFormat,
// } from 'react-number-format';
// import { Input } from './input';

// const persianNumeral = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

// type NumberInputProps = NumericFormatProps & {
//   label: string;
//   icon?: React.ReactNode;
//   errors?: string[];
// };

// export function NumberInput({
//   label,
//   icon,
//   errors,
//   ...props
// }: NumberInputProps) {
//   const {
//     isCharacterSame,
//     removeFormatting,
//     id,
//     name,
//     'aria-describedby': ariaDescribedby,
//     className,
//     placeholder,
//     ...rest
//   } = useNumericFormat({
//     thousandSeparator: ',',
//     thousandsGroupStyle: 'thousand',
//     ...props,
//   });

//   const _removeFormatting: typeof removeFormatting = val => {
//     if (!removeFormatting) return val;
//     const _val = val.replace(
//       new RegExp(persianNumeral.join('|'), 'g'),
//       $1 => persianNumeral.indexOf($1) + '',
//     );
//     return removeFormatting(_val);
//   };

//   const _isCharacterSame: typeof isCharacterSame = compareMeta => {
//     if (!isCharacterSame) return false;
//     const isCharSame = isCharacterSame(compareMeta);
//     const {
//       formattedValue,
//       currentValue,
//       formattedValueIndex,
//       currentValueIndex,
//     } = compareMeta;
//     const curChar = currentValue[currentValueIndex];
//     const newChar = formattedValue[formattedValueIndex];
//     const curPersianChar = persianNumeral[Number(curChar)] ?? curChar;
//     const newPersianChar = persianNumeral[Number(newChar)] ?? newChar;
//     return isCharSame || curPersianChar === newPersianChar;
//   };

//   return (
//     <Input
//       label={label}
//       icon={icon}
//       errors={errors}
//       className={className}
//       id={id}
//       name={name}
//       aria-describedby={ariaDescribedby}
//       placeholder={placeholder}
//     >
//       {({ ref, ...props }) => (
//         <NumberFormatBase
//           getInputRef={ref}
//           removeFormatting={_removeFormatting}
//           isCharacterSame={_isCharacterSame}
//           {...props}
//           {...rest}
//         />
//       )}
//     </Input>
//   );
// }
