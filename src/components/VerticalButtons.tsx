import { ChevronUpIcon, ChevronDownIcon } from "@heroicons/react/24/solid";
interface Props {
  children: string;
  top: () => void;
  down: () => void;
}

const VerticalButtons = ({ children, top, down }: Props) => {
  return (
    <div className="px-4 pt-2 flex flex-col items-center justify-center">
      <h1 className="text-black text-xl font-semibold py-2 px-4 block">
        {children}
      </h1>
      <div className="flex flex-col items-center max-w-md w-full">
        <button
          onClick={top}
          className="flex-1 bg-gray-100 hover:bg-gray-200 active:bg-gray-300 text-black font-semibold py-2 px-4 transition duration-200 ease-in-out h-20 mx-auto text-xl rounded-xl flex items-center justify-center w-full mb-1"
        >
          <ChevronUpIcon className="h-8 w-8 text-gray-700" />
        </button>
        <button
          onClick={down}
          className="flex-1 bg-gray-100 hover:bg-gray-200 active:bg-gray-300 text-black font-semibold py-2 px-4 transition duration-200 ease-in-out h-20 mx-auto text-xl rounded-xl flex items-center justify-center w-full mt-1"
        >
          <ChevronDownIcon className="h-8 w-8 text-gray-700" />
        </button>
      </div>
    </div>
  );
};

export default VerticalButtons;
