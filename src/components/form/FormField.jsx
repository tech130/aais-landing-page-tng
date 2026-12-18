import { ChevronDown } from 'lucide-react';

/**
 * One labelled form control (text input or select) with its inline error.
 * `field` comes from FORM_FIELDS; `styles` is the parent form's CSS module so
 * each design can restyle the same markup.
 */
export default function FormField({ field, styles, id, error, value, ...control }) {
  const { name, label, type, placeholder, options, inputMode, autoComplete, maxLength, readOnly } = field;
  const errorId = `${id}-error`;
  const shared = {
    id,
    name,
    value,
    required: true,
    'aria-required': true,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? errorId : undefined,
    ...control,
  };

  return (
    <div className={`${styles.field} ${error ? styles.hasError : ''}`} data-field={name}>
      <label htmlFor={id} className={styles.label}>
        {label}
        <span className={styles.required} aria-hidden="true">
          *
        </span>
      </label>
      {type === 'select' ? (
        <span className={styles.selectWrap}>
          <select {...shared} className={styles.control} data-empty={value === '' || undefined}>
            <option value="" disabled>
              {placeholder}
            </option>
            {options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <ChevronDown className={styles.chevron} aria-hidden="true" />
        </span>
      ) : (
        <input
          {...shared}
          type={type}
          className={styles.control}
          placeholder={placeholder}
          inputMode={inputMode}
          autoComplete={autoComplete}
          maxLength={maxLength}
          readOnly={readOnly}
          aria-readonly={readOnly || undefined}
        />
      )}
      {error && (
        <p id={errorId} className={styles.fieldError}>
          {error}
        </p>
      )}
    </div>
  );
}
