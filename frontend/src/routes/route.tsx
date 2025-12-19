import { BrowserRouter, Route, Routes } from "react-router-dom"
import { Login } from "@/pages/Login"
import { Register } from "@/pages/Register"
import { ChatEmpty } from "@/pages/chat"
import { ChatConversation } from "@/pages/chat"
import { ProtectedRoute } from "@/components/ProtectedRoute"
import { NotFound } from "@/pages/NotFound"


function Router(){
    return (
     <BrowserRouter>
        <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/registro" element={<Register />} />
            <Route 
              path="/conversas" 
              element={
                <ProtectedRoute>
                  <ChatEmpty />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/chat/:id" 
              element={
                <ProtectedRoute>
                  <ChatConversation />
                </ProtectedRoute>
              } 
            />
            <Route path="*" element={<NotFound/>} />
        </Routes>
     </BrowserRouter>
    )
}
export default Router