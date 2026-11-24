# Командный трекер задач
## Запуск
### API
```bash
cd team-tasks-api
npm ci
npm start
```
API будет доступен на `http://localhost:3001`.

### UI
```bash
cd team-tasks-ui
npm ci
npm run dev
```
UI будет доступен на `http://localhost:5173`.

## Схема данных

```text
User = { id: string, name: string, email: string }
Task = { id: string, userId: string, title: string, status: 'todo' | 'doing' | 'done' }
```
| Данные | Где хранятся | Источник |
|---|---|---|
| Участники | state.users в src/features/users/usersSlice.js | GET /users через fetch в src/features/users/usersMiddleware.js |
| Избранное | state.ui.favoriteUserIds в src/features/ui/uiSlice.js | действия пользователя toggleFavorite |
| Задачи | кэш state.tasksApi в src/features/tasks/tasksApi.js | GET, POST, PATCH, DELETE /tasks через RTK Query |
| Фильтр задач | URL ?status=todo или ?status=doing или ?status=done | useSearchParams в src/pages/UserTasksPage.jsx |
| Черновики форм и сообщения валидации | локальный useState компонентов src/components/AddTaskForm.jsx и src/components/TaskEditForm.jsx | действия пользователя |
| Начальные данные API | src/seed.json в team-tasks-api | при первом запуске API создаёт data/db.json и сохраняет в нём изменения |

## Что написано вручную для users и что RTK Query сделал для tasks

Для users вручную написаны usersSlice с полями items, status, error и requestId, actions usersRequested, usersLoading, usersLoaded, usersFailed, селекторы selectUsersItems и selectUserById, а также собственный usersMiddleware, который проверяет состояние загрузки, вызывает fetch по адресу `http://localhost:3001/users`, проверяет response.ok, разбирает JSON, защищает от дублей и устаревших ответов по requestId и отправляет usersLoaded или usersFailed.
Для tasks RTK Query по описанию в tasksApi.js сам создал query-хуки и mutation-хуки, выполняет запросы через fetchBaseQuery, кэширует списки задач с разными userId и status и отдельные задачи, хранит состояния isLoading, isFetching, isError и error, обновляет данные после mutation через providesTags и invalidatesTags, а неиспользуемый кэш хранит в течение keepUnusedDataFor. Копии задач в обычном tasksSlice нет: единственный источник данных для задач кэш RTK Query.