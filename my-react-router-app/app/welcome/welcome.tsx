import logoDark from "./logo-dark.svg";
import logoLight from "./logo-light.svg";

export function Welcome() {
  return (
    <main>
      <div>
        <h1 className="flex-auto w-full h-10 bg-amber-100 text-black box-border p-8 ">Painel do aluno </h1> 
         <button className="bg-blue-500 text-white px-2 py-2 rounded box-border">Adicionar tarefa</button>
      </div>
      <div className=" border-l-4 box-content size-32 border-4 p-4 inline-grid float-start object-cover w-3xs ">Tarefas 12 4 para hoje </div>
       
      <div className="box-content size-32 border-4 p-4 float-left padding w-3xs"> Concluidas 8 Bom desempenho </div>
     
      <div className=" border-l-4 box-content size-32 border-4 p-4 float-end w-3xs">Pendentes 4 Atenção Necessária</div>
      
      <div className="text-balance box-content size-32 border-2 rounded-md border-b-2 p-4 float-left w-full">
        <h1  className="border-b-2">Atividades Recentes </h1>
        <button className="float-end text-blue-600 ">Hoje</button>
        <h1  className="border-b-2"> Revisar conteúdo de React</h1>
         <button className="float-end text-amber-600 ">Amanhã</button>
        <h1 className="border-b-2"> Entregar exercício de tailwind</h1>
         <button className="float-end text-green-600 ">Concluido</button>
        <h1 className="border-b-2"> Estuadar componentes </h1>
         <button className="float-end text-red-700">Pendente</button>
        <h1 className="border-b-2"> Montar a pagina responsiva</h1>

      </div>

       
            
                 
    </main>
  );
}

