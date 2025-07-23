interface Props {
  children: string;
  onClick: () => void;
}

const Button = ({ children, onClick }: Props) => {
  return (
    <div className="px-4 pt-2 flex-1 min-h-0 flex flex-col">
      <button
        onClick={onClick}
        className="min-h-0 max-h-20 flex-1 bg-gray-100 hover:bg-gray-200 active:bg-gray-300 text-black font-semibold py-2 px-4 transition duration-200 ease-in-out mx-auto block max-w-md w-full text-xl rounded-xl dark:bg-neutral-800 dark:hover:bg-neutral-900 dark:active:bg-neutral-950 dark:text-white cursor-pointer"
      >
        {children}
      </button>
    </div>
  );
};

export default Button;
