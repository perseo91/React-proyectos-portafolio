import { Link } from "react-router-dom"
function NavBar(){


    return( <nav className="bg-white dark:bg-slate-800 shadow-lg border-b border-slate-200 dark:border-slate-700 mb-4">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center space-x-2">
                            <div className="w-10 h-10 bg-linear-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center shadow-md">
                                <span className="text-white font-bold text-xl">P</span>
                            </div>
                            <span className="text-2xl font-bold bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                                Proyectos
                            </span>
                        </Link>
                    </div>

                    <div className="flex space-x-4">
                        <Link
                            to="/"
                            className="text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                        >
                            Lista de Proyectos
                        </Link>
                        <Link
                            to="/crear"
                            className="bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium shadow-md hover:shadow-lg transition-all"
                        >
                            Nuevo Proyecto
                        </Link>
                    </div>
                </div>
            </div>
        </nav>)
}
export default NavBar