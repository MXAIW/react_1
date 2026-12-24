import './Main.css'
import Card from './Card';

function Main(props)
{
	console.log(props.db);
	return (
		<main>
			{
				Object.keys(props.db).map
				(
					index =>
					{
						//console.log(props.db[index]);
						return (
							<Card human={ props.db[index] } />
							//<img src={props.db[index].photo } />
						)
					}
				)
			}
		</main>
	)
}
export default Main;