// import{ useState } from 'react';


// // const users = [
// //   {
// //     id: 1,
// //     username: 'Bob',
// //     email:'Bob@gmail.com'
// //   },
// //    {
// //     id: 2,
// //     username: 'Alex',
// //     email:'Alex@gmail.com'
// //   },
  
// // ]

// // import React from 'react'

// export default function App() {
//   const [users, setUsers] = useState([]);
//   const [ form, setForm] = useState({
//     username: '',
//     email: ''
//   });

//   const onChange = (e) => {
//     const {value, name} = e.target;
//     setForm((prev) => ({...prev, [name]: value}));
//   };

//   const addUser = (e) => {
//     e.preventDefault();
//     setUsers(prev =>[...prev, {
//       id: Date.now(),
//       ...form
//     }]);
//     setForm({
//       username:'',
//       email:''
//     })

//   };

//   const deleteUser = (id) => {
//     setUsers(prev => prev.filter(user => user.id !== id));
//   };


  
//   return (
//     <div>
//       <form onSubmit={addUser}>
//         <input type="email" 
//         name='email'
//         value={form.email}
//         onChange={onChange}
//         placeholder='Введите почту'
//         />
//         <input type="text" 
//         name='username'
//         value={form.username}
//         onChange={onChange}
//         placeholder='Введите username'
//         />
//         <button type='submit'>создать пользователя</button>
//       </form>

//       {users.map((user) => (
//         <div key={user.id}>
//           <h2>{user.username}</h2>
//           <span><strong>почта: </strong>{user.email}</span>
//           <button type='button' onClick={() => deleteUser(user.id)}>удалить</button>
//         </div>
//       ))} 
//       {users.length === 0 && <p style={{ color: 'orange'}}>Список пользователей пуст</p>}
//     </div>
//   )
// }
      
    
import { useState } from 'react';
import { Input, Button, Card, Modal } from 'antd';

export default function App() {
  const [posts, setPosts] = useState([]);

  const [form, setForm] = useState({
    title: '',
    description: ''
  });

  const [open, setOpen] = useState(false);
  const [postId, setPostId] = useState(null);

  const onChange = (e) => {
    const { value, name } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const addPost = (e) => {
    e.preventDefault();

    if (form.title.trim() === '' || form.description.trim() === '') {
      return;
    }

    setPosts((prev) => [...prev, {
      id: Date.now(),
      ...form
    }]);

    setForm({
      title: '',
      description: ''
    });
  };

  const deletePost = () => {
    setPosts((prev) => prev.filter((post) => post.id !== postId));
    setOpen(false);
  };

  return (
    <div className="app">
      <h1>Мои посты</h1>

      <form onSubmit={addPost}>
        <Input
          name="title"
          value={form.title}
          onChange={onChange}
          placeholder="Введите заголовок"
        />

        <Input.TextArea
          name="description"
          value={form.description}
          onChange={onChange}
          placeholder="Введите описание"
          rows={3}
        />

        <Button type="primary" htmlType="submit">
          Добавить
        </Button>
      </form>

      {posts.map((post) => (
        <Card key={post.id} title={post.title}>
          <p>{post.description}</p>

          <Button
            danger
            onClick={() => {
              setPostId(post.id);
              setOpen(true);
            }}
          >
            Удалить
          </Button>
        </Card>
      ))}

      {posts.length === 0 && <p>Список постов пуст</p>}

      <Modal
        title="Удалить пост?"
        open={open}
        onOk={deletePost}
        onCancel={() => setOpen(false)}
        okText="Да"
        cancelText="Отмена"
      >
        Вы действительно хотите удалить этот пост?
      </Modal>
    </div>
  );
}