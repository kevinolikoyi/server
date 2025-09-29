import mongoose from 'mongoose';

const todoSchema = new mongoose.Schema({
  text: {
    type: String,
    required: true,
  },
  priority: {
    type: String,
    enum: ['Urgente', 'Moyenne', 'Basse'],
    default: 'Moyenne',
  },
  completed: {
    type: Boolean,
    default: false,
  },
}, { timestamps: true });

const Todo = mongoose.model('Todo', todoSchema);

export default Todo;