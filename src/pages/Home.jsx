import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux';
import { deleteUser } from '../redux/UserReducer';
import { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Button } from "@/components/ui/button"
import { Pencil, Trash2, Plus } from "lucide-react";

const Home = () => {
  const navigate = useNavigate();
  const users = useSelector((state) => state.users);
  const dispatch = useDispatch();

  console.log(users);
console.log(Array.isArray(users));
  return (
    <div className="min-h-screen bg-linear-to-br from-sky-50 via-white to-indigo-100 py-16 px-4">
    <div className='max-w-6xl mx-auto'>
      <div className='flex flex-col sm:flex-row items-center justify-between gap-4 mb-8'>
        <h1 className="text-4xl font-bold text-slate-800">User Management</h1>
        <Button className="shadow-md" onClick={() => { navigate("/add-user") }}><Plus className="mr-2 h-4 w-4" />Create User</Button>
      </div >

      <div className='rounded-2xl bg-white shadow-xl border border-slate-200 p-6'>
        <Table>
          <TableCaption className="mt-4 text-slate-500">List of Members</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead className="font-semibold">ID</TableHead>
              <TableHead className="font-semibold">Name</TableHead>
              <TableHead className="font-semibold">Email</TableHead>
              <TableHead className="font-semibold text-center">Action</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id} className="hover:bg-slate-50 transition">
                <TableCell>{user.id}</TableCell>
                <TableCell className="font-medium">{user.name}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>
                  <div className="flex gap-2 justify-center">
                    <Button variant="secondary" size="sm" onClick={() => navigate(`/edit-user/${user.id}`)}>
                      <Pencil className="h-4 w-4 mr-1" />
                      Edit
                    </Button>

                    <Button variant="destructive" size="sm" onClick={() => dispatch(deleteUser(user.id))}>
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </div>

                </TableCell>
              </TableRow>
            ))}
          </TableBody>

          <TableFooter>
            <TableRow>
              <TableCell colSpan={3} className="font-semibold">Total Users</TableCell>
              <TableCell className="font-semibold text-center">{users.length}</TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </div>

    </div>
    </div>
  )
}

export default Home