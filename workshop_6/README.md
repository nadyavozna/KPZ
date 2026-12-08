# Лабораторно-практична робота №6

## Впровадження сервісного шару, валідації та DTO

## 1. Опис проєкту

Проєкт реалізує REST API для системи обліку клієнтів та договорів агентства нерухомості.

Серверну частину розроблено з використанням **Node.js**, **Express.js**, **TypeScript**, **TypeORM** та **PostgreSQL**.

Метою роботи було вдосконалення архітектури наявного бекенд-додатку шляхом розділення відповідальності між шарами, перенесення логіки роботи з базою даних у сервіси, перевірки вхідних даних за допомогою middleware та формування контрольованих відповідей API за допомогою DTO.

## 2. Реалізація сервісного шару

Для винесення логіки взаємодії з базою даних із контролерів створено окремі класи сервісів у каталозі `src/services`.

У проєкті реалізовано такі сервіси:

- `ClientService.ts` — робота з клієнтами;
- `ContractService.ts` — робота з договорами та пов’язаними клієнтами;
- `UserService.ts` — робота з користувачами системи.

### ClientService

Містить такі методи:

- `create()` — створення клієнта;
- `findAll()` — отримання списку клієнтів;
- `findOne()` — пошук клієнта за ідентифікатором;
- `update()` — оновлення даних клієнта;
- `delete()` — видалення клієнта.

### ContractService

Містить такі методи:

- `create()` — створення договору з прив’язкою до наявного клієнта;
- `findAll()` — отримання списку договорів разом із пов’язаними клієнтами;
- `findOne()` — пошук договору за ідентифікатором;
- `update()` — оновлення даних договору;
- `delete()` — видалення договору.

### UserService

Відповідає за операції з користувачами: отримання списку та окремого користувача, оновлення й видалення, реєстрацію, авторизацію та зміну пароля.

Під час отримання публічної інформації про користувачів пароль не включається до вибірки. Для авторизації сервіс отримує хеш пароля та перевіряє його відповідність введеному значенню.

### Приклад реалізації ClientService

```typescript
import { getRepository } from 'typeorm';
import { Client } from 'orm/entities/clients/Client';
import { CustomError } from 'utils/response/custom-error/CustomError';

export class ClientService {
  private clientRepository = getRepository(Client);

  async create(data: Partial<Client>): Promise<Client> {
    const client = this.clientRepository.create(data);
    await this.clientRepository.save(client);
    return client;
  }

  async findAll(): Promise<Client[]> {
    return this.clientRepository.find();
  }

  async findOne(id: string): Promise<Client> {
    const client = await this.clientRepository.findOne({ where: { id } });

    if (!client) {
      throw new CustomError(
        404,
        'General',
        `Client with id:${id} not found.`,
        ['Client not found.']
      );
    }

    return client;
  }
}
```

Інші методи сервісу виконують оновлення та видалення записів із попередньою перевіркою існування клієнта. Для обробки помилок збереження або видалення використовуються об’єкти `CustomError`.

Після рефакторингу контролери клієнтів, договорів, користувачів та авторизації звертаються до відповідних сервісів. Прямі виклики репозиторіїв і логіка роботи з базою даних винесені з робочих контролерів.

## 3. Валідація вхідних даних через Middleware

Для перевірки даних, які надходять у запитах API, використовується бібліотека `validator`. Валідація реалізована у вигляді окремих middleware-функцій, розміщених у каталозі `src/middleware/validation`.

Створено валідатори для операцій створення та редагування клієнтів:

- `clients/validatorCreate.ts`;
- `clients/validatorEdit.ts`.

Також створено валідатори для договорів:

- `contracts/validatorCreate.ts`;
- `contracts/validatorEdit.ts`.

У перевірках клієнтів контролюються:

- обов’язкові поля;
- довжина текстових значень;
- коректність електронної пошти;
- коректність номера телефону.

Під час перевірки договорів контролюються:

- наявність і коректність дати `timec`;
- додатне ціле значення `client_id`;
- додатне ціле значення `code_id`;
- наявність `status` та допустима довжина значення;
- додатне числове значення `budget`;
- наявність `locationrealty` і `typerealty` та допустима довжина цих значень.

У разі виявлення некоректних даних middleware формує помилку `CustomError` зі статусом `400` і типом `Validation`. Помилка передається до загального обробника помилок, який формує відповідь API.

Валідаційні middleware підключені до маршрутів до виклику контролерів. Наприклад, для клієнтів перевірка виконується перед обробниками `POST` та `PATCH`, а для договорів — перед обробниками `POST` та `PATCH`.

### Приклад підключення валідатора до маршрутів

```typescript
import { Router } from 'express';

import { create, list, show, edit, destroy } from 'controllers/clients';
import validatorCreate from 'middleware/validation/clients/validatorCreate';
import validatorEdit from 'middleware/validation/clients/validatorEdit';

const router = Router();

router.post('/', validatorCreate, create);
router.get('/', list);
router.get('/:id([0-9]+)', show);
router.patch('/:id([0-9]+)', validatorEdit, edit);
router.delete('/:id([0-9]+)', destroy);
```

У результаті некоректний запит відхиляється до виконання логіки контролера та не передається на збереження до бази даних.

## 4. Формування відповідей за допомогою DTO

Для контролю структури відповідей API створено класи DTO у каталозі `src/dto`:

- `ClientResponseDTO.ts`;
- `ContractResponseDTO.ts`.

### ClientResponseDTO

Визначає публічні поля клієнта:

- `id`;
- `fullname`;
- `passportnum`;
- `address`;
- `email`;
- `phone`.

### ContractResponseDTO

Визначає поля договору:

- `id`;
- `timec`;
- `client_id`;
- `client`;
- `code_id`;
- `status`;
- `budget`;
- `locationrealty`;
- `typerealty`.

Якщо договір містить пов’язаний об’єкт клієнта, він також перетворюється на `ClientResponseDTO`. Таким чином, вкладений об’єкт клієнта повертається у контрольованому форматі.

### Приклад реалізації ClientResponseDTO

```typescript
import { Client } from 'orm/entities/clients/Client';

export class ClientResponseDTO {
  id: number;
  fullname: string;
  passportnum: string;
  address: string;
  email: string;
  phone: string;

  constructor(client: Client) {
    this.id = client.id;
    this.fullname = client.fullname;
    this.passportnum = client.passportnum;
    this.address = client.address;
    this.email = client.email;
    this.phone = client.phone;
  }
}
```

### Приклад реалізації ContractResponseDTO

```typescript
import { Contract } from 'orm/entities/contracts/Contract';
import { ClientResponseDTO } from './ClientResponseDTO';

export class ContractResponseDTO {
  id: number;
  timec: Date;
  client_id: number;
  client: ClientResponseDTO;
  code_id: number;
  status: string;
  budget: number;
  locationrealty: string;
  typerealty: string;

  constructor(contract: Contract) {
    this.id = contract.id;
    this.timec = contract.timec;
    this.client_id = contract.client_id;
    this.client = contract.client
      ? new ClientResponseDTO(contract.client)
      : null;
    this.code_id = contract.code_id;
    this.status = contract.status;
    this.budget = contract.budget;
    this.locationrealty = contract.locationrealty;
    this.typerealty = contract.typerealty;
  }
}
```

DTO використовуються в контролерах створення, отримання списку та отримання окремого запису для клієнтів і договорів. Завдяки цьому клієнт API отримує лише визначені поля, а внутрішня структура entity не повертається безпосередньо.

## 5. Розподіл відповідальності між шарами

У результаті рефакторингу архітектура додатку має такий розподіл відповідальності:

- **Middleware** — перевіряє вхідні дані запиту до виконання контролера. У разі помилки формує `CustomError` зі статусом `400`.
- **Controller** — приймає HTTP-запит, отримує параметри та дані запиту, викликає відповідний метод сервісу, за потреби перетворює отриману entity на DTO та формує HTTP-відповідь.
- **Service** — містить логіку роботи з конкретною сутністю, виконує операції створення, пошуку, оновлення та видалення, а також перевірки, необхідні для виконання бізнес-операцій.
- **Repository** — забезпечує доступ до бази даних через TypeORM. Сервіс використовує репозиторій для отримання, створення, збереження та видалення entity.

Такий поділ зменшує навантаження на контролери, спрощує підтримку коду та робить логіку роботи з даними більш структурованою.

## 6. REST API та перевірка роботи

**Базовий шлях API:** `/v1`

### Клієнти — `/v1/clients`

| Метод | Маршрут | Опис |
|---|---|---|
| `GET` | `/v1/clients` | Отримати список клієнтів |
| `GET` | `/v1/clients/:id` | Отримати клієнта за ідентифікатором |
| `POST` | `/v1/clients` | Створити клієнта з перевіркою вхідних даних |
| `PATCH` | `/v1/clients/:id` | Оновити клієнта з перевіркою вхідних даних |
| `DELETE` | `/v1/clients/:id` | Видалити клієнта |

### Договори — `/v1/contracts`

| Метод | Маршрут | Опис |
|---|---|---|
| `GET` | `/v1/contracts` | Отримати список договорів із пов’язаними клієнтами |
| `GET` | `/v1/contracts/:id` | Отримати договір за ідентифікатором |
| `POST` | `/v1/contracts` | Створити договір із перевіркою вхідних даних |
| `PATCH` | `/v1/contracts/:id` | Оновити договір із перевіркою вхідних даних |
| `DELETE` | `/v1/contracts/:id` | Видалити договір |

### Результати тестування в Postman

Під час тестування в Postman перевірено такі сценарії:

1. **Отримання списку клієнтів.** Запит `GET /v1/clients` успішно повертає список клієнтів. Дані у відповіді мають структуру `ClientResponseDTO`.
2. **Надсилання некоректного запиту на створення клієнта.** Запит `POST /v1/clients` із некоректними або відсутніми обов’язковими полями повертає статус `400 Bad Request`. У відповіді міститься тип помилки `Validation` та перелік помилок перевірки полів.
3. **Отримання списку договорів.** Запит `GET /v1/contracts` успішно повертає договори разом із вкладеними даними клієнтів. Структура договору та вкладеного клієнта відповідає `ContractResponseDTO` і `ClientResponseDTO`.
4. **Надсилання некоректного запиту на створення договору.** Запит `POST /v1/contracts` із некоректними даними повертає статус `400 Bad Request` та повідомлення про помилки валідації.

Отже, перевірено як відхилення некоректних даних на рівні middleware, так і формування успішних відповідей за допомогою DTO.

## 7. Використані технології

- Node.js;
- TypeScript;
- Express.js;
- TypeORM;
- PostgreSQL;
- validator;
- JWT;
- Postman.

## 8. Структура проєкту

Основні каталоги та файли, що використовуються в роботі:

```text
src/
├── controllers/                 # Контролери обробки HTTP-запитів
├── services/                    # Сервісний шар із логікою роботи з сутностями
├── middleware/                  # Проміжне програмне забезпечення
│   └── validation/              # Middleware-функції валідації
├── dto/                         # DTO для відповідей API
├── orm/
│   ├── entities/                # Сутності TypeORM
│   ├── config/                  # Конфігурація підключення до БД
│   └── migrations/              # Міграції бази даних
├── routes/                      # Маршрути REST API
└── utils/
    └── response/
        └── custom-error/        # CustomError та типи помилок
```

## 9. Перевірка типів TypeScript

Для перевірки відповідності типів у проєкті виконано команду:

```bash
npm run tsc
```

Перевірка завершилася успішно, помилок TypeScript не виявлено.

## 10. Результати роботи

У межах лабораторно-практичної роботи №6 виконано рефакторинг бекенд-додатку системи обліку клієнтів та договорів агентства нерухомості.

Створено сервісний шар для клієнтів, договорів і користувачів. Логіку взаємодії з репозиторіями винесено з контролерів у відповідні сервіси.

Реалізовано middleware-валідацію даних для створення та редагування клієнтів і договорів. Перевірки виконуються до виклику контролерів, а некоректні запити повертають помилку `400 Bad Request`.

Створено `ClientResponseDTO` та `ContractResponseDTO`, які визначають контрольовану структуру відповідей API. DTO використовуються під час створення та отримання клієнтів і договорів.

Роботу API перевірено за допомогою Postman. Перевірку типів TypeScript виконано успішно.

Оновлений проєкт додано до папки `workshop_6` існуючого GitHub-репозиторію та опубліковано у гілці `main`.

> **Примітка:** скріншоти запитів Postman із помилкою валідації `400 Bad Request` та успішною відповіддю у форматі DTO необхідно додати до звіту або репозиторію.
