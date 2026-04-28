export default function Sidebar({ setPage, setDemo }) {
  return (
    <div className="w-64 bg-black/40 backdrop-blur-lg p-5 border-r border-gray-700">
      <h2 className="text-2xl text-sky-400 font-bold mb-5">
        FairHire
      </h2>

      <ul className="space-y-3">
        <li
  onClick={() => {
    setPage("biaschain");
    setDemo(false);
  }}
  className="cursor-pointer hover:text-sky-400"
>
  📊 BiasChain
</li>

<li
  onClick={() => {
    setPage("whatif");
    setDemo(false);
  }}
  className="cursor-pointer hover:text-sky-400"
>
  🎛️ What-If
</li>

<li
  onClick={() => {
    setPage("biaslens");
    setDemo(false);
  }}
  className="cursor-pointer hover:text-sky-400"
>
  ⚡ BiasLens
</li>
      </ul>
    </div>
  );
}