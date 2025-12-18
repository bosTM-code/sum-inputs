import { useMemo, useState } from "react";

export default function App() {
  const [values, setValues] = useState({ a: "", b: "", c: "" });
  const [sum, setSum] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const result = useMemo(() => {
    return (
      (Number(values.a) || 0) +
      (Number(values.b) || 0) +
      (Number(values.c) || 0)
    );
  }, [values]);

  const calculateSum = () => setSum(result);

  const styles = {
    page: {
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "#0b1220",
      padding: 20,
      fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial",
    },
    card: {
      width: "100%",
      maxWidth: 420,
      background: "rgba(255,255,255,0.06)",
      border: "1px solid rgba(255,255,255,0.12)",
      borderRadius: 18,
      padding: 20,
      boxShadow: "0 20px 60px rgba(0,0,0,0.35)",
      color: "#eaf0ff",
    },
    title: { margin: 0, fontSize: 20, fontWeight: 700 },
    subtitle: { margin: "6px 0 18px", opacity: 0.8, fontSize: 13 },
    row: {
      display: "grid",
      gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
      gap: 10,
    },

    input: {
      width: "100%",
      padding: "12px 12px",
      borderRadius: 12,
      border: "1px solid rgba(255,255,255,0.16)",
      background: "rgba(255,255,255,0.08)",
      color: "#eaf0ff",
      outline: "none",
      fontSize: 14,
      boxSizing: "border-box",
      minWidth: 0,
    },
    actions: {
      display: "grid",
      gridTemplateColumns: "1fr",
      gap: 10,
      marginTop: 14,
    },
    button: {
      padding: "12px 14px",
      borderRadius: 12,
      border: "1px solid rgba(255,255,255,0.18)",
      background:
        "linear-gradient(135deg, rgba(120,145,255,0.9), rgba(120,255,210,0.55))",
      color: "#07101f",
      fontWeight: 800,
      cursor: "pointer",
      fontSize: 14,
    },
    sumWrap: { marginTop: 14 },
    label: { fontSize: 12, opacity: 0.8, marginBottom: 6 },
    sumInput: {
      width: "100%",
      padding: "12px 12px",
      borderRadius: 12,
      border: "1px solid rgba(255,255,255,0.16)",
      background: "rgba(255,255,255,0.10)",
      color: "#eaf0ff",
      outline: "none",
      fontSize: 14,
      boxSizing: "border-box",
      minWidth: 0,
    },
    hint: { marginTop: 10, fontSize: 12, opacity: 0.7, lineHeight: 1.4 },
    preview: {
      marginTop: 10,
      fontSize: 12,
      opacity: 0.9,
      display: "flex",
      justifyContent: "space-between",
      gap: 10,
    },
    chip: {
      padding: "6px 10px",
      borderRadius: 999,
      border: "1px solid rgba(255,255,255,0.14)",
      background: "rgba(255,255,255,0.06)",
      fontSize: 12,
      whiteSpace: "nowrap",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Сума трьох чисел</h1>
        <div style={styles.subtitle}>
          Введи 3 значення → натисни кнопку → сума запишеться в 4-й інпут.
        </div>

        <div style={styles.row}>
          <input
            style={styles.input}
            type="text"
            name="a"
            placeholder="число 1"
            value={values.a}
            onChange={handleChange}
          />
          <input
            style={styles.input}
            type="text"
            name="b"
            placeholder="число 2"
            value={values.b}
            onChange={handleChange}
          />
          <input
            style={styles.input}
            type="text"
            name="c"
            placeholder="число 3"
            value={values.c}
            onChange={handleChange}
          />
        </div>

        <div style={styles.actions}>
          <button style={styles.button} onClick={calculateSum}>
            Порахувати суму
          </button>
        </div>

        <div style={styles.sumWrap}>
          <div style={styles.label}>Сума</div>
          <input style={styles.sumInput} type="text" value={sum} readOnly />
        </div>

        <div style={styles.preview}>
          <span style={styles.chip}>Поточна сума: {result}</span>
          <span style={styles.chip}>Порожнє поле = 0</span>
        </div>

        <div style={styles.hint}>
          Порада: можна вводити й дробові числа (наприклад, <b>12.5</b>).
        </div>
      </div>
    </div>
  );
}
