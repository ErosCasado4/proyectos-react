//Como exportar una función reutilizable, carta de Twitter
//En la funcion, pasamos una serie de parametros que queremos que evalue
import { useState } from "react"
export function TwitterFollowCard ({ children ,userName, initialIsFollowing }){
    const [isFollowing, setIsFollowing] = useState(initialIsFollowing)
    //con setIsFollowing lo que buscamos en tener actualizado el dato del Follow
    //Con esto de abajo renderizamos y propagamos los cambios en el DOM hacia abajo
    console.log('[TwitterFollowCard] render with userName: ', userName)


    //Children permite heredar
    const text = isFollowing ? 'Siguiendo' : 'Seguir'
    const buttonClassName = isFollowing
    ? 'tw-followCard-button is-following'
    : 'tw-followCard-button'

    const handleClick = () => {
        setIsFollowing(!isFollowing)
    }

    return (
    <article className='tw-followCard'>
            <header className='tw-followCard-header'>
                <img 
                className='tw-followCard-avatar'
                alt="El avatar seleccionado" 
                //Queremos que evalue una expresión, por eso la siguiente linea va entre llaves
                src={`https://unavatar.io/twitter/${userName}`} />
                <div className='tw-followCard-info'>
                    <strong>{children}</strong>
                    <span className='tw-followCard-infoUsername'>{userName}</span>
                </div>
            </header>

            <aside>
                <button className={buttonClassName} onClick={handleClick}>
                    <span className="tw-followCard-text">{text}</span>
                    <span className="tw-followCard-stopFollow">Dejar de seguir</span>
                </button>
            </aside>
        </article>
    )
}