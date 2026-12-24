import './Card.css';
import male from '../icons/male.png'
import female from '../icons/female.png'

function Card(props)
{
	return (
		<div className="card">
			<img src={props.human.photo} />
			<img src={props.human.pol == 'male' ? male : female} className="pol" />
			<div>{props.human.name} {props.human.surname} {props.human.age}</div>
		</div>
	)
}
export default Card;