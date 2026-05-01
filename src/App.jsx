import Accordion from './components/Accordion';
import { faqData } from './api/faqsdatas';

function App() {
  console.log('FAQ Data:', faqData); // Debugging line to check data
  return (
    <div className="min-h-screen bg-gray-900 p-4 text-white md:p-8 flex justify-center items-center">
      <div className="max-w-7xl w-full">
        <h1 className="text-5xl md:text-7xl font-bold text-purple-500 mb-20 text-center">
          Frequently Asked Questions
        </h1>
        <Accordion data={faqData} />
      </div>
    </div>
  );
}

export default App;
