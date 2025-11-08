import React from "react";
import { useForm } from "react-hook-form";
import styles from "./DynamicForm.module.css";

const DynamicForm = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Form submitted:", data);
  };

  // відслідковуємо перше поле
  const firstFieldValue = watch("firstField");

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
      <div className={styles.inputGroup}>
        <label>Перше поле (мінімум 5 символів):</label>
        <input
          {...register("firstField", { required: true, minLength: 5 })}
          placeholder="Введіть текст"
        />
        {errors.firstField && (
          <span className={styles.error}>
            Мінімальна довжина — 5 символів
          </span>
        )}
      </div>

      {/* Показуємо друге поле тільки якщо перше валідне */}
      {firstFieldValue && firstFieldValue.length >= 5 && (
        <div className={styles.inputGroup}>
          <label>Друге поле:</label>
          <input
            {...register("secondField", { required: true })}
            placeholder="Тепер введіть сюди"
          />
          {errors.secondField && (
            <span className={styles.error}>Поле обов’язкове</span>
          )}
        </div>
      )}

      <button type="submit" className={styles.button}>
        Відправити
      </button>
    </form>
  );
};

export default DynamicForm;
