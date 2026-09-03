import React from 'react';
import TaskDetailCard from './components/TaskDetailCard';
import TaskNotFound from './components/TaskNotFound';
import { getTodoDetail } from '@/lib/todos';

type TaskDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function TaskDetailPage({ params }: TaskDetailPageProps) {
  const { id } = await params;
  const todo = await getTodoDetail(id);

  if (!todo) {
    return <TaskNotFound id={id} />;
  }

  return <TaskDetailCard todo={todo} />;
}
