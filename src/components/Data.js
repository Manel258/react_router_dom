import React from 'react'
import { useLoaderData } from 'react-router-dom'

const Data = () => {
  const DogUrl = useLoaderData()
  //dispo seulement dans router-dom, permet d'afficher les images
  //useeffet ramène les données après le rendering, useloaderdata avant le rendering
  //utiliser plusieurs useEffect peut causer des conflits(pertes de données)
  //pour grands appels a l'API, c'est mieux d'utiliser userLoaderData
  return (
    <div>
      <h1 id="">
        <img src={DogUrl} alt=''></img>
      </h1>
    </div>
  )
}

export default Data

export const DataLoader = async() =>{
  try{
    const response = await fetch("https://random.dog/woof.json")
    const data = await response.json()
    return data.url
  }
  catch(error){
    console.error("Error found")
  }
}