import { useState, useEffect } from "react";
import { db } from "./firebase";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc
} from "firebase/firestore";

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const todosCollection = collection(db, "todos");

  const fetchTodos = async () => {
    const data = await getDocs(todosCollection);
    setTodos(data.docs.map(d => ({ ...d.data(), id: d.id })));
  };

  const addTodo = async () => {
    if (!input.trim()) return;

    await addDoc(todosCollection, { title: input });
    setInput("");
    fetchTodos();
  };

  const deleteTodo = async (id) => {
    const todoDoc = doc(db, "todos", id);
    await deleteDoc(todoDoc);
    fetchTodos();
  };

  const updateTodo = async () => {
    if (!editText.trim()) return;

    const todoDoc = doc(db, "todos", editId);

    await updateDoc(todoDoc, {
      title: editText
    });

    setEditId(null);
    setEditText("");
    fetchTodos();
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // ✅ STYLES FIXED (must be inside component, above return)
  const styles = {
    container: {
      maxWidth: "500px",
      margin: "50px auto",
      padding: "20px",
      border: "1px solid #ddd",
      borderRadius: "10px",
      fontFamily: "Arial"
    },
    title: {
      textAlign: "center"
    },
    inputContainer: {
      display: "flex",
      gap: "10px",
      marginBottom: "20px"
    },
    input: {
      flex: 1,
      padding: "8px"
    },
    addBtn: {
      backgroundColor: "green",
      color: "white",
      border: "none",
      padding: "8px 12px",
      cursor: "pointer",
      borderRadius: "5px"
    },
    list: {
      listStyle: "none",
      padding: 0
    },
    item: {
      display: "flex",
      justifyContent: "space-between",
      marginBottom: "10px",
      padding: "10px",
      border: "1px solid #eee",
      borderRadius: "5px"
    },
    editBtn: {
      marginRight: "5px",
      borderRadius: "5px"
    },
    deleteBtn: {
      backgroundColor: "red",
      color: "white",
      border: "none",
      padding: "5px 8px",
      cursor: "pointer",
      borderRadius: "5px"
    },
    saveBtn: {
      backgroundColor: "blue",
      color: "white",
      border: "none",
      padding: "5px 8px",
      cursor: "pointer",
      borderRadius: "5px"
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Todo App</h1>

      <div style={styles.inputContainer}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter todo"
          style={styles.input}
        />
        <button onClick={addTodo} style={styles.addBtn}>
          Add
        </button>
      </div>

      <ul style={styles.list}>
        {todos.map(todo => (
          <li key={todo.id} style={styles.item}>
            {editId === todo.id ? (
              <>
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  style={styles.input}
                />
                <button onClick={updateTodo} style={styles.saveBtn}>
                  Save
                </button>
              </>
            ) : (
              <>
                <span>{todo.title}</span>
                <div>
                  <button
                    onClick={() => {
                      setEditId(todo.id);
                      setEditText(todo.title);
                    }}
                    style={styles.editBtn}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteTodo(todo.id)}
                    style={styles.deleteBtn}
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;