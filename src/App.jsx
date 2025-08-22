import { useState } from 'react'
import './App.css'
import { TwitterFollowCard } from './TwitterFollowCard.jsx'

/*Uno de los ultimos pasos de la primera clase, en vez de dar los componentes ya hechos como en las tarjetas
ya creadas con los componentes hechos, los pasaremos en Array a continuación */

const users = [
    {
        userName: 'SirCrocodile_YT',
        name: 'Sir Crocodile',
        isFollowing: true
    },
    {
        userName: 'erejeje',
        name: 'Erejeje',
        isFollowing: true
    },
    {
        userName: 'elonmox',
        name: 'Elon Mox',
        isFollowing: false
    }
]
export function App () {
    /* Lo de abajo es otra forma, erronea, de pasar los parametros
    const sircrocodile = {isFollowing: true, userName: 'SirCrocodile_YT'}
    const erejeje = {isFollowing: false, userName: 'Erejeje'}
    const mestar = {isFollowing: true, userName: 'SMestar'}
    //const format = (userName) => `@${userName}`
    //const formattedUserName = <span>@SirCrocodile_YT</span>

    /*De esta manera, lo que hacemos con dicha funcion es que el resto de cartas
    creadas posteriores hereden el comportamiento, es decir, tanto el @ del user,
    como tambien posibles cambios de estado(seguido, no seguido)*/
   
   /*const [name, setName] = useState('sircrocodile')

    console.log('render with name: ', name)*/

    return (
        //Forma breve de usar React.Fragment <> </>
        //el icon no se ve correcto porque no hay imagen asociada al enlace, pero es un ejemplo
        //'App' lo hemos creado parq configurar el espacio de separacion establecido entre
        //los diferentes componentes TwitterFollowCard que aparezcan
        //con format, hemos pasadfo la funcion como Prompt
        <section className='App'>
            {
                users.map(({userName, name, isFollowing}) => (
                        <TwitterFollowCard
                        key={userName}
                        userName={userName}
                        initialIsFollowing={isFollowing}
                    >
                        {name}
                    </TwitterFollowCard>
                    )
                )
            }

        {/*Forma de hacerlo sin Array, no recomendado
        hay que usar Key para que no salte Warning, lo suyo es que sea un identificador unico
        del usuario y no asociarlo al index
        <TwitterFollowCard userName= "SirCrocodile_YT" initialIsFollowing={true} > 
        Sir Crocodile
        </TwitterFollowCard>

        <TwitterFollowCard userName="Erejeje" >
        Sir Erejeje 
        </TwitterFollowCard>}

        { /* forma de comentar en JSX */}

        <TwitterFollowCard userName="SMestar" > 
        Mestar 
        </TwitterFollowCard>

        {/* <button onClick={() => setName('jotape')}>
            Cambio nombre
        </button> */}

    </section>
    )
    //isFollowing si no te le incluye parametro pasa True
}