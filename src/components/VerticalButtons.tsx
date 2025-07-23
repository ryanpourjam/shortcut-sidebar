import { ChevronUpIcon, ChevronDownIcon } from "@heroicons/react/24/solid";
interface Props {
  children: string;
  top: () => void;
  down: () => void;
}

const VerticalButtons = ({ children, top, down }: Props) => {
  return (
    <div className="px-4 flex-1 min-h-0 flex flex-col items-center justify-center">
      <h1 className="text-black text-xl font-semibold pb-2 px-4 block dark:text-white">
        {children}
      </h1>
      <div className="flex-1 min-h-0 flex flex-col items-center max-w-md w-full">
        <button
          onClick={top}
          className="min-h-0 max-h-15 flex-1 bg-gray-100 hover:bg-gray-200 active:bg-gray-300 text-black font-semibold py-2 px-4 transition duration-200 ease-in-out mx-auto text-xl rounded-xl flex items-center justify-center w-full mb-1 dark:bg-neutral-800 dark:hover:bg-neutral-900 dark:active:bg-neutral-950 cursor-pointer"
        >
          <ChevronUpIcon className="h-8 w-8 text-gray-700 dark:text-white" />
        </button>
        <button
          onClick={down}
          className="min-h-0 max-h-15 flex-1 bg-gray-100 hover:bg-gray-200 active:bg-gray-300 text-black font-semibold py-2 px-4 transition duration-200 ease-in-out mx-auto text-xl rounded-xl flex items-center justify-center w-full mt-1 dark:bg-neutral-800 dark:hover:bg-neutral-900 dark:active:bg-neutral-950 cursor-pointer"
        >
          <ChevronDownIcon className="h-8 w-8 text-gray-700 dark:text-white" />
        </button>
      </div>
    </div>
  );
};

export default VerticalButtons;
