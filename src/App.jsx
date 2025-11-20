import Header from "./components/header";
import Board from "./components/Board";
import { useEffect, useState } from "react";

function App() {
	let initialBoard = {
		id: "board-1",
		columns: [
			{
				id: "col-1",
				title: "To Do",
				cards: [
					{ id: "card-1", title: "Сделать макет" },
					{ id: "card-2", title: "Настроить проект" },
				],
			},
			{
				id: "col-2",
				title: "In Progress",
				cards: [{ id: "card-3", title: "Пишу компоненты Column/Card" }],
			},
			{
				id: "col-3",
				title: "Done",
				cards: [{ id: "card-4", title: "Инициализация Vite/CRA" }],
			},
		],
	};
	const [isColumns, setIsColumns] = useState(() => {
		const save = localStorage.getItem("kanban-cards");
		if (save) return JSON.parse(save);
		return initialBoard.columns;
	});

	useEffect(() => {
		localStorage.setItem("kanban-cards", JSON.stringify(isColumns));
	}, [isColumns]);

	const handleChange = (newTitle, cardId, columnsId) => {
		const newColumns = isColumns.map((el) => {
			if (el.id === columnsId) {
				const newCards = el.cards.map((prev) => {
					if (prev.id === cardId) {
						return { ...prev, title: newTitle };
					}
					return prev;
				});
				return { ...el, cards: newCards };
			}
			return el;
		});

		setIsColumns(newColumns);
	};
	const handleDelete = (columnsId, cardId) => {
		const newColumn = isColumns.map((el) => {
			if (columnsId === el.id) {
				const newCards = el.cards.filter((el) => el.id !== cardId);
				return { ...el, cards: newCards };
			}
			return el;
		});
		setIsColumns(newColumn);
	};

	const handleAdd = (columnId, cardData) => {
		let newCard = {
			id: String(Date.now()) + Math.floor(Math.random() * 1000),
			title: cardData,
		};
		const newColumn = isColumns.map((el) => {
			if (el.id === columnId) {
				return { ...el, cards: [...el.cards, newCard] };
			}
			return el;
		});
		setIsColumns(newColumn);
		return newCard;
	};
	//---- Drop Dowm
	// карточка, которую перетаскиваем
	const [currenBoard, setCurrenBoard] = useState(null);
	const [currenItem, setCurrenItem] = useState(null);

	const dragOverHandler = (e) => {
		e.preventDefault();
		// e.target.style.boxShadow = "0 4px 3px gray";
	};

	const dragLeaveHandler = (e) => {
		e.target.style.boxShadow = "none";
	};

	const dragStartHandler = (e, column, card) => {
		e.currentTarget.classList.add("dragging");
		setCurrenBoard(column);
		setCurrenItem(card);
	};

	const dragEndHandler = (e) => {
		e.target.style.boxShadow = "none";
	};
	const dragHandler = (e, column, card) => {
		e.preventDefault();

		// safety
		if (!currenItem || !currenBoard) return;

		// получаем массивы карточек — поддерживаем оба варианта: card / cards
		const fromCards = Array.isArray(currenBoard.card)
			? currenBoard.card
			: Array.isArray(currenBoard.cards)
			? currenBoard.cards
			: null;

		const toCards = Array.isArray(column.card)
			? column.card
			: Array.isArray(column.cards)
			? column.cards
			: null;

		if (!fromCards || !toCards) {
			console.warn("dragHandler: fromCards/toCards not found", {
				currenBoard,
				column,
			});
			return;
		}

		// находим индекс перетаскиваемого элемента по id (динамично)
		const currentIndex = fromCards.findIndex((c) => c.id === currenItem.id);
		if (currentIndex === -1) {
			console.warn(
				"dragHandler: current item not found in source",
				currenItem
			);
			return;
		}

		// извлекаем элемент (splice возвращает массив)
		const [movedItem] = fromCards.splice(currentIndex, 1);

		// определяем индекс для вставки
		const dropIndex = toCards.findIndex((c) => c.id === (card && card.id));
		if (dropIndex === -1) {
			// если не нашли карточку-цель, добавляем в конец
			toCards.push(movedItem);
		} else {
			// вставляем после цели (как у тебя было раньше dropIndex + 1)
			toCards.splice(dropIndex + 1, 0, movedItem);
		}

		// обновляем isColumns — учитываем, что у исходной/целевой колонки
		// в исходных данных ключ называется `cards` (в initialBoard), поэтому пишем set с `cards`.
		const newColumns = isColumns.map((el) => {
			if (el.id === column.id) {
				// целевая колонка — положим туда toCards (нормализуем ключ)
				return { ...el, cards: toCards };
			}
			if (el.id === (currenBoard.id || currenBoard?.id)) {
				// исходная колонка — положим туда fromCards
				return { ...el, cards: fromCards };
			}
			return el;
		});

		setIsColumns(newColumns);

		// очистка визуала
		if (e.currentTarget) e.currentTarget.style.boxShadow = "none";

		// опционально очистить текущие
		setCurrenBoard(null);
		setCurrenItem(null);
	};

	return (
		<div className="app">
			<Header />
			<Board
				isColumns={isColumns}
				// setColumns={setIsColumns}
				onChangeTitle={handleChange}
				onDelete={handleDelete}
				onAdd={handleAdd}
				dragOverHandler={dragOverHandler}
				dragLeaveHandler={dragLeaveHandler}
				dragStartHandler={dragStartHandler}
				dragEndHandler={dragEndHandler}
				dragHandler={dragHandler}
			/>
		</div>
	);
}
export default App;
