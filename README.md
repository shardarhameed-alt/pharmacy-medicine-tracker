# ABC Pharmacy - Medicine Tracker

Single page application to keep track of medicines and their sales.

- **Backend:** .NET Core Web API
- **Frontend:** React
- **Storage:** JSON files (`MyConsoleApp/Data`)

## How to run

```
dotnet run --project MyConsoleApp
```

Open the URL shown in the console.

## Features

- List of medicines in a grid (Notes not shown)
- Red row: expiry date is less than 30 days away
- Yellow row: quantity in stock is less than 10
- Search by medicine name
- Add a new medicine
- Sell a medicine and view sale records

## API

| Method | URL | Description |
|---|---|---|
| GET | `/api/medicines?search=name` | List medicines |
| POST | `/api/medicines` | Add a medicine |
| GET | `/api/sales` | List sale records |
| POST | `/api/sales` | Record a sale |

## Assumptions

- If a medicine is both expiring soon and low in stock, the row is shown red.
- A sale cannot be more than the quantity in stock.
