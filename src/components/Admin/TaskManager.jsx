import React, { useState } from 'react';
import { Plus, Calendar, Clock, Trash2, Edit2 } from 'lucide-react';

const TaskManager = ({ tasks, members, onCreateTask, onUpdateTask, expanded = false }) => {
  const [taskForm, setTaskForm] = useState({
    title: '',
    description: '',
    frequency: 'daily',
    assignedTo: '',
    dueDate: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!taskForm.title.trim()) return;
    
    const dueDate = taskForm.dueDate || new Date().toISOString().split('T')[0];
    onCreateTask({
      ...taskForm,
      dueDate,
      assignedTo: parseInt(taskForm.assignedTo)
    });
    
    setTaskForm({
      title: '',
      description: '',
      frequency: 'daily',
      assignedTo: '',
      dueDate: ''
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTaskForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleDelete = (taskId) => {
    onUpdateTask(taskId, { deleted: true });
  };

  const handleToggleComplete = (taskId, completed) => {
    onUpdateTask(taskId, { completed: !completed });
  };

  return (
    <div className={`bg-white rounded-2xl shadow-lg ${expanded ? '' : 'h-fit'}`}>
      <div className="p-6 border-b">
        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <span>Task Management</span>
          <span className="text-sm font-normal text-gray-500 bg-gray-100 px-2 py-1 rounded">
            {tasks.length} tasks
          </span>
        </h2>
      </div>

      <div className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4 mb-6 p-4 bg-gray-50 rounded-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Task Title *
              </label>
              <input
                type="text"
                name="title"
                value={taskForm.title}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., Clean kitchen, Take out trash"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Assign To
              </label>
              <select
                name="assignedTo"
                value={taskForm.assignedTo}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select member</option>
                {members.map(member => (
                  <option key={member.id} value={member.id}>
                    {member.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={taskForm.description}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Add details about the task..."
              rows="2"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Frequency
              </label>
              <select
                name="frequency"
                value={taskForm.frequency}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="biweekly">Bi-weekly</option>
                <option value="monthly">Monthly</option>
                <option value="one-time">One Time</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Due Date
              </label>
              <input
                type="date"
                name="dueDate"
                value={taskForm.dueDate}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add Task
              </button>
            </div>
          </div>
        </form>

        <div className="space-y-3 max-h-96 overflow-y-auto">
          {tasks.length === 0 ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-600">No tasks created yet</p>
              <p className="text-sm text-gray-500 mt-1">Create your first task above</p>
            </div>
          ) : (
            tasks.map(task => {
              const assignedMember = members.find(m => m.id === task.assignedTo);
              return (
                <div
                  key={task.id}
                  className={`p-4 border rounded-lg transition-all ${
                    task.completed
                      ? 'bg-green-50 border-green-200'
                      : 'bg-white border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3 flex-1">
                      <button
                        onClick={() => handleToggleComplete(task.id, task.completed)}
                        className={`mt-1 w-5 h-5 rounded border flex-shrink-0 ${
                          task.completed
                            ? 'bg-green-500 border-green-500'
                            : 'border-gray-300 hover:border-green-500'
                        }`}
                      >
                        {task.completed && (
                          <svg className="w-full h-full text-white" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        )}
                      </button>
                      
                      <div className="flex-1">
                        <h3 className={`font-medium ${
                          task.completed ? 'line-through text-gray-500' : 'text-gray-800'
                        }`}>
                          {task.title}
                        </h3>
                        
                        {task.description && (
                          <p className="text-sm text-gray-600 mt-1">{task.description}</p>
                        )}
                        
                        <div className="flex flex-wrap items-center gap-3 mt-2">
                          {assignedMember && (
                            <span className="inline-flex items-center gap-1 text-xs px-2 py-1 bg-blue-100 text-blue-800 rounded-full">
                              <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                              {assignedMember.name}
                            </span>
                          )}
                          
                          <span className="inline-flex items-center gap-1 text-xs text-gray-500">
                            <Calendar className="w-3 h-3" />
                            {task.dueDate}
                          </span>
                          
                          <span className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded-full">
                            {task.frequency}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 ml-4">
                      <button
                        onClick={() => handleDelete(task.id)}
                        className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                        title="Delete task"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="mt-6 pt-6 border-t">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded"></div>
                <span className="text-gray-600">
                  Completed: {tasks.filter(t => t.completed).length}
                </span>
              </span>
              <span className="flex items-center gap-2">
                <div className="w-3 h-3 bg-yellow-500 rounded"></div>
                <span className="text-gray-600">
                  Pending: {tasks.filter(t => !t.completed).length}
                </span>
              </span>
            </div>
            
            <div className="text-gray-600">
              {tasks.length > 0 && (
                <span>
                  {Math.round((tasks.filter(t => t.completed).length / tasks.length) * 100)}% complete
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskManager;