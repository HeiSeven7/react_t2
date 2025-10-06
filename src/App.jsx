import './App.css';
import styles from './app.module.css';

import { useState } from 'react';

export const App = () => {
	let [value, setValue] = useState('');
	let [list, setList] = useState([]);
	let [error, setError] = useState('');

	const onInputButtonClick = () => {
		let promptValue = prompt('Введите значение');
		if (promptValue.length < 3) {
			setError('Введенное значение должно содержать минимум 3 символа');
		} else {
			setValue(promptValue);
			setError('');
		}
	};

	const onAddButtonClick = () => {
		if (value.length >= 3) {
			setList((v) => [...v, { id: Date.now(), value }]);
			setValue(''), setError('');
		}
	};

	let isValueValid;
	if (value.length < 3) {
		isValueValid = false;
	} else {
		isValueValid = true;
	}

	const errorBlock = <div className={styles.error}>{error}</div>;
	const emptyListBlock = <p className={styles['no-margin-text']}>Нет добавленных элементов</p>;

	return (
		<div className="app">
			<h1 className={styles['page-heading']}>Ввод значения</h1>
			<p className={styles['no-margin-text']}>
				Текущее значение <code>value</code>: "
				<output className={styles['current-value']}>{value}</output>"
			</p>
			{error !== '' && errorBlock}
			<div className={styles['buttons-container']}>
				<button className={styles.button} onClick={onInputButtonClick}>
					Ввести новое
				</button>
				<button className={styles.button} disabled={!isValueValid} onClick={onAddButtonClick}>
					Добавить в список
				</button>
			</div>
			<div className={styles['list-container']}>
				<h2 className={styles['list-heading']}>Список:</h2>
				{list.length === 0 && emptyListBlock}
				<ul className={styles.list}>
					{list.map(({ id, value }) => (
						<li className={styles['list-item']} key={id}>
							{value}, Дата создания: {new Date(id).toLocaleString()}
						</li>
					))}
				</ul>
			</div>
		</div>
	);
};
