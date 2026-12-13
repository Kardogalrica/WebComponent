class Calendario extends HTMLElement {
	
	static css = `.container {
	width:500px !Important;
	height:500px;
	display:flex;
	justify-content:center;
	align-items:center;
}

.calendar {
	width:100%;
	height:400px;
	margin:24px;
	font-size:100%;
	border-radius:5px;
	border: 1px solid #A7A9AC;
}

.month {
	width:85%;
	display:flex;
	justify-content:space-between;
	gap:10px;
	align-items:center;
	text-align:center;
	margin-bottom:10px;
	color:#0091DA;
	font-weight: bold;
}

.month {
	cursor:pointer;
	padding-left:2rem;
	padding-right:2rem;
}

.month h1 {
	font-weight:bold;
	letter-spacing:0.2rem;
	margin-top:10px;
	font-size:80% !important;
	text-align:left;
}

.icon {
	display:flex;
	gap:14px;
}


.weekdays {
	display:flex;
	align-items:center;
	margin-bottom:10px;
}

.date {
	width:70%;
}

.weekdays div {
	font-weight:400;
	letter-spacing:0.1rem;
	width:14.28%;
	display:flex;
	justify-content:center;
	align-items:center;
	gap:3px;
}


.days {
	width:100%;
	display: flex;
	flex-direction:row;
	flex-wrap: wrap;
	height:302px;
	margin-left:3px
}

.days div {
	height:14.28%;
	width:14.28%;
	display:flex;
	justify-content:center;
	align-items:center;
	text-align:center;
	gap:3px;
	transition: background-color 0.2s;
	border-radius:50%;
}

.days div:hover:not(.select) {
	background-color:#A7A9AC;
	cursor:pointer;
}

.days div.prev-date:hover:not(.select),
.days div.next-date:hover:not(.select) {
	cursor: not-allowed;
	event-pointer:none;
}

.prev-date,
.next-date {
	opacity:0.5;
}

.select {
	background-color:#0091DA;
}`
	static get observedAttributes() {
		return ["data-valor"];
	}
	
	constructor() {
		super()
		
		this.attachShadow({mode:'open'})
		
		const style = document.createElement('style');
		
		let count = 0;
		
		style.innerHTML = Calendario.css;
		
		const fill = document.createElement('div');
		fill.classList.add('container');
		
		fill.innerHTML = `<div class="calendar">
		
			<div class="month">
				<div class="date">
					<h1 data-mes></h1>
				</div>
				<div class="icon">
					<i class="fa fa-angle-left prev" data-prev>&lt;</i>
					<i class="fa fa-angle-right next" data-next>&gt;</i>
				</div>
			</div>
			
			<div class="weekdays">
				<div>Dom</div>
				<div>Seg</div>
				<div>Ter</div>
				<div>Qua</div>
				<div>Qui</div>
				<div>Sex</div>
				<div>Sab</div>
			</div>
			
			<div class="days" data-days>
			</div>
			
		</div>`;
		
		this.shadowRoot.append(style, fill);
		this.renderCalendar(this.dataValor,0);
		
		this.shadowRoot.querySelector('[data-prev]').addEventListener('click', () => {
		count = count-1;
		this.renderCalendar(this.dataValor,count);
		});
		
		
		this.shadowRoot.querySelector('[data-next]').addEventListener('click', () => {
		count = count+1;
		this.renderCalendar(this.dataValor,count);
		});
		
		
	}

	stringToDate(_date,_format,_delimiter) {
            var formatLowerCase=_format.toLowerCase();
            var formatItems=formatLowerCase.split(_delimiter);
            var dateItems=_date.split(_delimiter);
            var monthIndex=formatItems.indexOf("mm");
            var dayIndex=formatItems.indexOf("dd");
            var yearIndex=formatItems.indexOf("yyyy");
            var month=parseInt(dateItems[monthIndex]);
            month-=1;
            var formatedDate = new Date(dateItems[yearIndex],month,dateItems[dayIndex]);
            return formatedDate;
	}


	renderCalendar = (data,incremento) => {
		let inputDate = this.stringToDate(data,"yyyy/MM/dd","/");
		let inputeDateDia = inputDate.getDate();
		let inputeDateMes = inputDate.getMonth();
		let inputDateAno = inputDate.getYear();
		inputDate.setMonth(inputDate.getMonth()+incremento);
		const months = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
		
		const monthDays = this.shadowRoot.querySelector('[data-days]');
		
		inputDate.setDate(1);

		const lastDay = new Date(inputDate.getFullYear(),inputDate.getMonth()+1,0).getDate();
		const prevLastDay = new Date(inputDate.getFullYear(),inputDate.getMonth(),0).getDate();
		const fristDayIndex = inputDate.getDay();
		const lastDayIndex = new Date(inputDate.getFullYear(),inputDate.getMonth()+1,0).getDay();
		const nextDays = 7-lastDayIndex-1;
		
		this.shadowRoot.querySelector('[data-mes]').innerHTML = inputDate.getFullYear() +' '+months[inputDate.getMonth()];


		let days = '';
		
		for (let x = fristDayIndex; x > 0; x--) {
		let prevDay = 0;
		prevDay = prevLastDay - x + 1;
		days += '<div class="prev-date">'+prevDay+'</div>';
	}

	for (let i = 1; i <= lastDay; i++) {
		let dateCalendario = inputDate.getFullYear()+'/'+(inputDate.getMonth()+1)+'/'+i;
		if(i === inputeDateDia && inputDate.getMonth() === inputeDateMes && inputDate.getYear() === inputDateAno) {
		days += '<div class="select" data-calendario = '+dateCalendario+'>'+i+'</div>';
		} else {
		days += '<div data-calendario = '+dateCalendario+'>'+i+'</div>';
		}
	}

	for (let j = 1; j <= nextDays;j++) {
		days += '<div class="next-date">'+j+'</div>';
		
	}
	
	monthDays.innerHTML = days;
	
	
	let diasCalendario = this.shadowRoot.querySelectorAll('[data-calendario]');

	for (let current of diasCalendario) {
		
		current.addEventListener('click' , () => {
			//console.log(current.dataset.calendario);
			this.dataset.valor = current.dataset.calendario;
		})
		
	}

	}
		
	get dataValor() {
		let datavalor = this.dataset.valor;
		return datavalor;
	}
	
	attributeChangedCallback(name) {
		//console.log(name);
		this.renderCalendar(this.dataValor,0);
		
	}
}

customElements.define('rg-calendario', Calendario)





//const myProgressBar = document.querySelector('progress-bar');
//console.log(myProgressBar.percent);
//myProgressBar.percent = 80;