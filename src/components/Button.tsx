interface Props {
  children: string;
  onClick: () => void;
}

const Button = ({ children, onClick }: Props) => {
  return (
    <div className="px-4 pt-4">
      <button
        onClick={onClick}
        className="bg-gray-100 hover:bg-gray-200 active:bg-gray-300 text-black font-semibold py-2 px-4 rounded transition duration-200 ease-in-out h-17 mx-auto block max-w-md w-full text-xl rounded-xl dark:bg-neutral-800 dark:hover:bg-neutral-900 dark:active:bg-neutral-950 dark:text-white"
      >
        {children}
      </button>
    </div>
  );
};

export default Button;
