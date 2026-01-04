import { useNavigate, Link } from "react-router-dom";
import { CornerUpLeft } from "lucide-react";

export function RegistrationPage()
{
	const navigate = useNavigate();

	const handleSubmit = async (e) => {
		e.preventDefault();
		try {

			navigate('/');
		} catch (error) {
			const errMsg = error.response?.data?.message;
			console.log(error);
		}
	};

	return (
		<div className="w-[50%] p-8 m-auto mt-8 bg-white shadow-md rounded-lg border border-gray-300">
      <h3 className="header mb-2 text-xl flex justify-between">
        <Link to="/login"><CornerUpLeft/></Link> Зарегистрироваться <div></div>
      </h3>

			<form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            Имя
          </label>
          <input
            //{...register("FirstName")}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 focus:outline-none"
            placeholder="Введите ваше имя"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            Почта
          </label>
          <input
            //{...register("Email")}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 focus:outline-none"
            placeholder="Введите вашу почту"
          />
          {/*{errors.Email && (
            <p className="text-sm text-red-500 mt-1">
              {errors.Email.message}
            </p>
          )}*/}
        </div>

        <div>
          <label
            htmlFor="password"
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            Пароль
          </label>
          <input
            //{...register("Password")}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 focus:outline-none"
            type="password"
            placeholder="Введите ваш пароль"
          />
        </div>

        <div>
          <label
            htmlFor="confirmPassword"
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            Повторите пароль
          </label>
          <input
            //{...register("confirmPassword")}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 focus:outline-none"
            type="password"
            placeholder="Введите ваш пароль"
          />
          {/*{errors.confirmPassword && (
            <p className="text-sm text-red-500 mt-1">
              {errors.confirmPassword.message}
            </p>
          )}*/}
        </div>

        <button
          type="submit"
          className="w-full bg-blue-500 text-white font-semibold py-3 px-4 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2"
        >
          Зарегистрироваться
        </button>
      </form>
		</div>
	);
}