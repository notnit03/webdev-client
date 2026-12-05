import axios from "axios";
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const TODOS_API = `${HTTP_SERVER}/lab6/todos`;
const USERS_API = `${HTTP_SERVER}/api/users`;
export type Todo = {
  _id: string;
  title: string;
  completed: boolean;
};
export type LabUser = {
  _id: string;
  firstName?: string;
  lastName?: string;
  username: string;
  role: string;
  email?: string;
};
export const fetchStatus = async () => {
  const { data } = await axios.get(`${HTTP_SERVER}/lab6/status`);
  return data;
};
export const findAllTodos = async () => {
  const { data } = await axios.get(TODOS_API);
  return data as Todo[];
};
export const findCompletedTodos = async () => {
  const { data } = await axios.get(`${TODOS_API}?completed=true`);
  return data as Todo[];
};
export const createTodo = async (todo: { title: string; completed: boolean }) => {
  const { data } = await axios.post(TODOS_API, todo);
  return data as Todo;
};
export const updateTodo = async (todo: Todo) => {
  const { data } = await axios.put(`${TODOS_API}/${todo._id}`, todo);
  return data as Todo;
};
export const deleteTodo = async (todoId: string) => {
  const { data } = await axios.delete(`${TODOS_API}/${todoId}`);
  return data;
};
export const findAllUsers = async () => {
  const { data } = await axios.get(USERS_API);
  return data as LabUser[];
};
export const findUsersByRole = async (role: string) => {
  const { data } = await axios.get(`${USERS_API}?role=${role}`);
  return data as LabUser[];
};
export const findUsersByPartialName = async (name: string) => {
  const { data } = await axios.get(`${USERS_API}?name=${name}`);
  return data as LabUser[];
};
export const createUser = async (user: Partial<LabUser> & { password: string }) => {
  const { data } = await axios.post(USERS_API, user);
  return data as LabUser;
};
export const updateUser = async (user: LabUser) => {
  const { data } = await axios.put(`${USERS_API}/${user._id}`, user);
  return data as LabUser;
};
export const deleteUser = async (userId: string) => {
  const { data } = await axios.delete(`${USERS_API}/${userId}`);
  return data;
};
