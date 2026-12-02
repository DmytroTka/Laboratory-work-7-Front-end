import { Component } from 'react';

const READ_BOOKS_FIRST_CLICK_CLS = 'read-books-after-first-click';
const READ_BOOKS_SECOND_CLICK_CLS = 'read-books-after-second-click';
const VIEW_FILMS_FIRST_CLICK_CLS = 'view-films-after-first-click';
const VIEW_FILMS_SECOND_CLICK_CLS = 'view-films-after-second-click';

class Content extends Component {
  constructor(props) {
    super(props);
    // За замовчуванням у script.js додавався SECOND_CLICK_CLS
    this.state = {
      isReadBooksFirstClick: false,
      isViewFilmsFirstClick: false,
    };
  }

  handleReadBooksClick = () => {
    this.setState((prevState) => ({
      isReadBooksFirstClick: !prevState.isReadBooksFirstClick,
    }));
  };

  handleViewFilmsClick = () => {
    this.setState((prevState) => ({
      isViewFilmsFirstClick: !prevState.isViewFilmsFirstClick,
    }));
  };

  render() {
    const readBooksClass = this.state.isReadBooksFirstClick
      ? READ_BOOKS_FIRST_CLICK_CLS
      : READ_BOOKS_SECOND_CLICK_CLS;

    const viewFilmsClass = this.state.isViewFilmsFirstClick
      ? VIEW_FILMS_FIRST_CLICK_CLS
      : VIEW_FILMS_SECOND_CLICK_CLS;

    return (
      <main>
        <h3>Освіта:</h3>
        <ul>
          <li>
            Повна загальна середня: Київська спеціалізована школа №252 ім.
            Василя Симоненка.
          </li>
          <li>
            Вища: НТУУ &quot;Київський політехнічний інститут ім. Ігоря
            Сікорського&quot;, ФІОТ, інженерія програмного забезпечення.
          </li>
        </ul>

        <h3>Хобі:</h3>
        <ul>
          <li>Програмування</li>
          <li
            id="read-books-li"
            className={readBooksClass}
            onClick={this.handleReadBooksClick}
            style={{ cursor: 'pointer' }}
          >
            Читання книг
          </li>
          <li
            id="view-films-li"
            className={viewFilmsClass}
            onClick={this.handleViewFilmsClick}
            style={{ cursor: 'pointer' }}
          >
            Перегляд фільмів і серіалів
          </li>
          <li>Гра у шахи</li>
          <li>Гра в комп&apos;ютерні ігри</li>
        </ul>

        <h3>Улюблені книги:</h3>
        <ol>
          <li>&quot;Спартак&quot; Рафаелло Джованьйолі</li>
          <li>&quot;Володар перстнів&quot; Дж. Р. Р. Толкін</li>
          <li>&quot;Гаррі Поттер&quot; Дж. К. Роулінг</li>
        </ol>

        <h2>Найбільш вподоване місто</h2>
        <p>
          Херсон — це чарівне місто на півдні України, яке розкинулося на
          мальовничому березі Дніпра. Воно славиться зеленими набережними,
          просторими вулицями та затишними парками, де можна відчути спокій і
          гармонію. Місто має багату історію та культурну спадщину, поєднуючи у
          собі дух старовини й сучасності. Херсонщина відома своїми соковитими
          кавунами, що стали символом регіону, а сам Херсон — гостинністю
          мешканців і теплим південним сонцем, яке робить його особливо
          привабливим для відпочинку та прогулянок.
        </p>
      </main>
    );
  }
}

export default Content;