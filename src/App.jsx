import { useEffect, useState } from 'react'
import './App.css'
import CharacterList from './components/CharacterList'


function App() {
  const [characters, setCharacters] = useState([]);
  const [inputText, setInputText] = useState();
  const [choose, setChoose] = useState();
  const [isLoading, setIsLoading] = useState(false);
  
  useEffect(()=>{
    fetchCharacters();
  },[inputText, choose])

  const fetchCharacters = async () =>{
    try{
      let url = "http://localhost:3000/api/characters"
      if(inputText && choose){
        url +="?search=" + inputText + "&house=" + choose
        console.log(url)
      }else{
        if(inputText){
        url += "?search=" + inputText; 
        console.log(url)
      }
      if(choose){
        url += "?house=" + choose;
        console.log(url)
      }
      }
      setIsLoading(true)
      const response = await fetch(url);
      const data = await response.json();
      console.log(data);
      
      if(data){
        setCharacters(data);
        console.log(data.data);
      
      }
    }catch(er){
      alert('Ошибка соединения ',+er.message)
    }finally{
      setIsLoading(false)
    }
  }

  return (
    <>
      <div className="header">
        <h1>Harry Potter</h1>
        <p>View all characters from the Harry Potter universe</p>
        <div className="search">
          <div className="search-char">
            <label htmlFor="">Name</label>
            <input type="text" placeholder='Input here' value={inputText} onInput={(e)=>{setInputText(e.target.value)}}/>
          </div>
          <div className="search-spisok">
            <label htmlFor="">School</label>
            <select name="" id="" onChange={(e)=>{setChoose(e.target.value)}}>
              <option value="">Choose one</option>
              <option value="Гриффиндор">Гриффиндор</option>
              <option value="Когтевран">Когтевран</option>
              <option value="Пуффендуй">Пуффендуй</option>
              <option value="Слизерин">Слизерин</option>
            </select>
          </div>
        </div>
        </div>
        <hr />
        {!isLoading ? <CharacterList characters={characters} /> : <div>Загрузка...</div>}
    </>
  )
}

export default App