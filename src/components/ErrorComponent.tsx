export default function ErrorComponent({ message }: { message: string }) {
  return (
    <div className="bg-red-50 border-l-4 border-red-500 p-4 my-8 rounded-lg">
      <div className="text-red-700">
        <strong className="font-bold">Error:</strong> {message}
      </div>
    </div>
  );
}