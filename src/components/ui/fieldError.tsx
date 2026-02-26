import { cn } from '@/lib/utils';

type FieldErrorProps = {
  errors: string[];
  inputId: string;
  className?: string;
};

export function FieldError({ errors, className, inputId }: FieldErrorProps) {
  return (
    <ul
      id={`errors-${inputId}`}
      
    >
      {errors.map((e, i) => (
        <li key={i}>{e}</li>
      ))}
    </ul>
  );
}
