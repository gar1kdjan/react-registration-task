import { useEffect, useRef, useState } from "react";
import styles from "./App.module.css";

const initialValues = {
  email: "",
  password: "",
  confirmPassword: "",
};

function validate(values) {
  const errors = {};

  if (!values.email.trim()) {
    errors.email = "Введите Email";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Введите корректный Email";
  }

  if (!values.password) {
    errors.password = "Введите пароль";
  } else if (values.password.length < 8) {
    errors.password = "Пароль должен содержать минимум 8 символов";
  } else if (!/[A-Za-z]/.test(values.password) || !/\d/.test(values.password)) {
    errors.password = "Пароль должен содержать латинскую букву и цифру";
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = "Повторите пароль";
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = "Пароли не совпадают";
  }

  return errors;
}

function App() {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});

  const buttonRef = useRef(null);
  const wasValidRef = useRef(false);

  const errors = validate(values);
  const isValid = Object.keys(errors).length === 0;

  useEffect(() => {
    if (isValid && !wasValidRef.current) {
      buttonRef.current?.focus();
    }

    wasValidRef.current = isValid;
  }, [isValid]);

  function handleChange(event) {
    const { name, value } = event.target;

    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleBlur(event) {
    const { name } = event.target;

    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!isValid) return;

    console.log("Данные регистрации:", values);
  }

  return (
    <main className={styles.page}>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <h1>Регистрация</h1>
        <p className={styles.subtitle}>Создайте новый аккаунт</p>

        <div className={styles.field}>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="example@mail.com"
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.email && errors.email && (
            <p className={styles.error}>{errors.email}</p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="password">Пароль</label>
          <input
            id="password"
            name="password"
            type="password"
            placeholder="Не менее 8 символов"
            autoComplete="new-password"
            value={values.password}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.password && errors.password && (
            <p className={styles.error}>{errors.password}</p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="confirmPassword">Повтор пароля</label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            placeholder="Повторите пароль"
            autoComplete="new-password"
            value={values.confirmPassword}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.confirmPassword && errors.confirmPassword && (
            <p className={styles.error}>{errors.confirmPassword}</p>
          )}
        </div>

        <button ref={buttonRef} type="submit" disabled={!isValid}>
          Зарегистрироваться
        </button>
      </form>
    </main>
  );
}

export default App;
