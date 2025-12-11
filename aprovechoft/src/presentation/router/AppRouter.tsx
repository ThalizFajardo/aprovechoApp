import React, { Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

const HomePage = React.lazy(() => import("../pages/HomePage"));
const ItemsPage = React.lazy(() => import("../pages/ItemsPage"));
const RegisterPage = React.lazy(() => import("../auth/login/LoginPage"));
const LoginPage = React.lazy(() => import("../auth/register/RegisterPage"));
const ProfileDashboard = React.lazy(() => import("../pages/ProfileDashboard"));
const Publish = React.lazy(() => import("../pages/Publish"));

const AppRouter = () => {
  
  
  
  return (
    <>
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
      
          <>
            <Route path="/" element={<HomePage />} />
            <Route path="/itemsPage/" element={<ItemsPage />} />
            <Route path="/profileDashboard/login/" element={<LoginPage />} />
            <Route path="/profileDashboard/register/" element={<RegisterPage />}
            />
          </>
        
          <>
            <Route path="/pubish/" element={<Publish />} />
            <Route path="/profileDashboard/" element={<ProfileDashboard />} />
          </>
        </Routes>
      </Suspense>
    </>
  );
};

export default AppRouter;
