// import { useForm } from "@tanstack/react-form"
// import styles from "@/styles/phone-form.module.css"
// import Image from "next/image";
// import { ButtonGlobal } from "@/components/ui/buttongl";
// import z from "zod";
// import { phoneRegex } from "@/lib/phoneRegex";
// import { NumberInput } from "@/components/ui/numberInput";
// import { IconPhoneFilled } from "@tabler/icons-react";
// import { fi } from "zod/locales";

// interface PhoneFormProps{
//   onSubmit: (values: {phone: string}) => void
// };

// export function PhoneForm({onSubmit}: PhoneFormProps){
//   const form = useForm({
//     defaultValues: {
//       phone: ''
//     },
//     onSubmit: ({value}) => {
//       onSubmit(value)
//     },
//   });

//   return(
//      <div className={styles.loginContainer}>
//       <div className={styles.upper}>
//           <Image src="/logo-qlty.png" alt="/logo-qlty" width={135} height={125}/>
//       </div>
//       <div className={styles.lower}>
//         <div className={styles.welcome}>
//           <p>خوش آمدید</p>
//           <p>برای ورود لطفا شماره موبایل خود را وارد نمایید. </p>
//         </div>
//         <div className={styles.form}>
//           <form action="" onSubmit={e=> {
//             e.preventDefault()
//             e.stopPropagation()
//             form.handleSubmit()}}>
//             <form.Field name="phone" validators={{
//               onChange: z.string().regex(phoneRegex,'شماره موبایل نا معتبر است')
//             }}>
//               {field => (
//                 <NumberInput
//                 label="شماره موبایل"
//                 icon={<IconPhoneFilled size={16}/>}
//                 placeholder="092212345678"
//                 allowLeadingZeros
//                 decimalScale={0}
//                 thousandSeparator={false}
//                 maxLength={11}
//                 minLength={11}
//                 type="tel"
//                 name={field.name}
//                 value={field.state.value}
//                 onValueChange={v => field.handleChange(v.value)}
//                 errors={field.state.meta.errors
//                   .map(e => e?.message)
//                   .filter(m => m !== undefined)
//                 }
//                 >
//                 </NumberInput>
//               )}

//             </form.Field>
//           </form>
//             <div className={styles.input}>
//                 <input type="text" name="phone" placeholder="مثال: 0922456789" ></input>
//             </div>
//             <div className={styles.button}>
//                 <ButtonGlobal className={styles.btn} type="button" >
//                     <a href=""></a>
//                 </ButtonGlobal>
//             </div>
//         </div>
//       </div>
//     </div>
//   )
// }
