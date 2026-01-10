import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center">
        <h1 className="text-4xl text-red-600 mb-4">Error 404</h1>
        <p className="text-xl text-gray-600 mb-4">Úi, Không tìm thấy trang hãy xem kĩ lại URL hoặc hỏi thằng làm web này</p>
        <a href="/" className="text-blue-500 hover:text-blue-700 underline">
          ĐI VỀ NHÀ
        </a>
      </div>
    </div>
  );
};

export default NotFound;
