import { Button } from '../../components/button'
import { CardDicipline } from '../../components/cardDicipline'
import { Nav } from '../../components/nav'


export const Home = () => {

   const data = [
        {
            title: 'Development',
            subtitle: 'Cafting response interfaces and  scalable architectures using React, Taldwind, and node',
            image: '',
            icon: '',
            diciplines: ['React', 'Talwind']
        },
          {
            title: 'Hardware',
            subtitle: 'Cafting response interfaces and  scalable architectures using React, Taldwind, and node',
            image: '',
            icon: '',
            diciplines: ['React', 'Talwind']
        },
    ]
  return (
    <div style={{height: 595,}}>
      Home Page
      {/* <Button
        label='Iniciar sesion'
        onClick={() => console.log('Hola mundo')}
        color = 'green'
        isOutline= {true}
      /> */}

     {/* {
       data.map((d) => (
        <CardDicipline
          title={d.title}
          subtitle={d.subtitle}
          icon={d.icon}
          diciplines={d.diciplines}
        />
      ))
     } */}

    </div>
  )
}
