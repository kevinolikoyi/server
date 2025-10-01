import express from 'express';
import {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo
} from '../controllers/todoController.js';

const router = express.Router();

/**
 * @swagger
 * /api/todos:
 *   get:
 *     summary: Récupère toutes les tâches
 *     tags:
 *       - Todos
 *     responses:
 *       200:
 *         description: Liste de toutes les tâches
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Todo'
 */
router.get('/', getAllTodos);

/**
 * @swagger
 * /api/todos/{id}:
 *   get:
 *     summary: Récupère une tâche par ID
 *     tags:
 *       - Todos
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: L'ID de la tâche
 *     responses:
 *       200:
 *         description: Tâche trouvée
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Todo'
 *       404:
 *         description: Tâche non trouvée
 */
router.get('/:id', getTodoById);

/**
 * @swagger
 * /api/todos:
 *   post:
 *     summary: Crée une nouvelle tâche
 *     tags:
 *       - Todos
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - text
 *               - priority
 *             properties:
 *               text:
 *                 type: string
 *                 description: Le texte de la tâche
 *               priority:
 *                 type: string
 *                 enum: [Urgente, Moyenne, Basse]
 *                 description: La priorité de la tâche
 *     responses:
 *       201:
 *         description: Tâche créée
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Todo'
 *       400:
 *         description: Erreur lors de la création
 */
router.post('/', createTodo);

/**
 * @swagger
 * /api/todos/{id}:
 *   put:
 *     summary: Met à jour une tâche existante
 *     tags:
 *       - Todos
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: L'ID de la tâche à mettre à jour
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               text:
 *                 type: string
 *               priority:
 *                 type: string
 *                 enum: [Urgente, Moyenne, Basse]
 *     responses:
 *       200:
 *         description: Tâche mise à jour
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Todo'
 *       404:
 *         description: Tâche non trouvée
 */
router.put('/:id', updateTodo);

/**
 * @swagger
 * /api/todos/{id}:
 *   delete:
 *     summary: Supprime une tâche
 *     tags:
 *       - Todos
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: L'ID de la tâche à supprimer
 *     responses:
 *       204:
 *         description: Tâche supprimée avec succès
 *       404:
 *         description: Tâche non trouvée
 */
router.delete('/:id', deleteTodo);

export default router;

/**
 * @swagger
 * components:
 *   schemas:
 *     Todo:
 *       type: object
 *       required:
 *         - _id
 *         - text
 *         - priority
 *       properties:
 *         _id:
 *           type: string
 *           description: L'ID unique de la tâche
 *         text:
 *           type: string
 *           description: Le texte de la tâche
 *         priority:
 *           type: string
 *           enum: [Urgente, Moyenne, Basse]
 *           description: La priorité de la tâche
 */
