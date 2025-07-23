import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/solid";
interface Props {
  children: string;
  left: () => void;
  right: () => void;
}

const SideButtons = ({ children, left, right }: Props) => {
  return (
    <div className="mt-1 px-4 pt-1 flex-1 min-h-0 flex flex-col items-center justify-start">
      <h1 className="text-black text-xl font-semibold pt-2 px-4 mb-2 block dark:text-white">
        {children}
      </h1>
      <div className="flex-1 min-h-0 flex items-stretch w-full max-w-md space-x-2 pt-0">
        <button
          onClick={left}
          className="min-h-0 max-h-18 flex-1 bg-gray-100 hover:bg-gray-200 active:bg-gray-300 text-black font-semibold py-2 px-4 transition duration-200 ease-in-out mx-auto text-xl rounded-xl inline-flex items-center justify-center mr-1 dark:bg-neutral-800 dark:hover:bg-neutral-900 dark:active:bg-neutral-950 cursor-pointer"
        >
          <ChevronLeftIcon className="h-8 w-8 text-gray-700 dark:text-white" />
        </button>
        <button
          onClick={right}
          className="min-h-0 max-h-18 flex-1 bg-gray-100 hover:bg-gray-200 active:bg-gray-300 text-black font-semibold py-2 px-4 transition duration-200 ease-in-out mx-auto text-xl rounded-xl inline-flex items-center justify-center ml-1 dark:bg-neutral-800 dark:hover:bg-neutral-900 dark:active:bg-neutral-950 cursor-pointer"
        >
          <ChevronRightIcon className="h-8 w-8 text-gray-700 dark:text-white" />
        </button>
      </div>
    </div>
  );
};

export default SideButtons;
