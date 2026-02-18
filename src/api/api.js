export const  getUsers  =async ()=>{
   const res = await fetch("https://jsonplaceholder.typicode.com/users");
   console.log(res);
  return res.json();
}

export const getUserById = async (id) => {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
  return res.json();
};