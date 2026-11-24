import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import LoadingState from './components/LoadingState'
import AppLayout from './layouts/AppLayout'
import UserLayout from './layouts/UserLayout'
import NotFoundPage from './pages/NotFoundPage'
import UsersPage from './pages/UsersPage'

const UserProfilePage = lazy(() => import('./pages/UserProfilePage'))
const UserTasksPage = lazy(() => import('./pages/UserTasksPage'))
const TaskPage = lazy(() => import('./pages/TaskPage'))
const FavoritesPage = lazy(() => import('./pages/FavoritesPage'))

function LazyPage({ children }) {
  return (
    <Suspense fallback={<LoadingState text="Загружаем страницу…" />}>
      {children}
    </Suspense>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Navigate to="/users" replace />} />
          <Route path="/users" element={<UsersPage />} />

          <Route path="/users/:userId" element={<UserLayout />}>
            <Route
              index
              element={
                <LazyPage>
                  <UserProfilePage />
                </LazyPage>
              }
            />
            <Route
              path="tasks"
              element={
                <LazyPage>
                  <UserTasksPage />
                </LazyPage>
              }
            />
          </Route>

          <Route
            path="/tasks/:taskId"
            element={
              <LazyPage>
                <TaskPage />
              </LazyPage>
            }
          />
          <Route
            path="/favorites"
            element={
              <LazyPage>
                <FavoritesPage />
              </LazyPage>
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
