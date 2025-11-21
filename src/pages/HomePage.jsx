import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <main className="flex-grow flex items-center justify-center px-4 sm:px-6 py-8 sm:py-12">
      <div className="bg-white rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-12 shadow-2xl max-w-xs sm:max-w-md w-full text-center">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-4 sm:mb-6">
          Chào mừng đến với Todo App!
        </h1>
        <p className="text-sm sm:text-base text-blue/90 mb-6 sm:mb-8">
          Quản lý công việc của bạn một cách dễ dàng và hiệu quả. Sản phẩm của nhóm 2 sinh viên ngành Công Nghệ Thông Tin HCMUS!
        </p>
        <Link 
          to="/todo" 
          className="inline-block bg-primary text-white font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg hover:bg-secondary hover:scale-105 text-sm sm:text-base"
        >
          Bắt đầu ngay! 
        </Link>
      </div>
    </main>
  );
}

export default HomePage;
