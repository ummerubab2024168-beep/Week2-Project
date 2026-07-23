'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers'; 

// 1. SIGN UP ACTION
export async function signup(formData) {
  const name = formData.get('name');
  const email = formData.get('email');
  const password = formData.get('password');

  if (!name || !email || !password) return { error: "All fields are required." };

  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) return { error: "Email already registered." };

  await prisma.user.create({
    data: { name, email, password },
  });

  redirect('/login');
}

// 2. LOGIN ACTION (Fixed)
export async function login(formData) {
  const email = formData.get('email');
  const password = formData.get('password');
  
  const user = await prisma.user.findUnique({ where: { email: email } });

  if (!user || user.password !== password) {
    return { error: "Invalid email or password." };
  }

  // Yahan fix kiya hai: Await cookies()
  const cookieStore = await cookies();
  cookieStore.set('userId', user.id, { secure: true }); 
  
  redirect('/dashboard');
}

// 3. ADD TASK (Fixed)
export async function addTask(formData) {
  const title = formData.get('title');
  const description = formData.get('description');
  if (!title) return;

  // Yahan fix kiya hai: Await cookies()
  const cookieStore = await cookies();
  const userId = cookieStore.get('userId')?.value;
  if (!userId) redirect('/login');

  await prisma.task.create({
    data: { title, description, userId: userId },
  });
  revalidatePath('/dashboard');
}

// 4. GET TASKS (Fixed)
export async function getTasks() {
  // Yahan fix kiya hai: Await cookies()
  const cookieStore = await cookies();
  const userId = cookieStore.get('userId')?.value;
  if (!userId) return [];

  return await prisma.task.findMany({
    where: { userId: userId },
    orderBy: { createdAt: 'desc' },
  });
}

// 5. DELETE TASK
export async function deleteTask(formData) {
  const id = formData.get('id');
  await prisma.task.delete({ where: { id: id } });
  revalidatePath('/dashboard');
}

// 6. SAVE SKETCH
export async function saveSketch(taskId, sketchData) {
  await prisma.task.update({
    where: { id: taskId },
    data: { sketch: sketchData },
  });
  revalidatePath('/dashboard');
}

// 7. CLEAR SKETCH
export async function clearSketch(taskId) {
  await prisma.task.update({
    where: { id: taskId },
    data: { sketch: null },
  });
  revalidatePath('/dashboard');
}

// 8. LOGOUT (Fixed)
export async function logout() {
  // Yahan fix kiya hai: Await cookies()
  const cookieStore = await cookies();
  cookieStore.delete('userId'); 
  redirect('/login');
}