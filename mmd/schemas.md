---

# Tauri IPC - Sequence Diagram
```mermaid
sequenceDiagram
  participant js as JS
  participant js1 as Promise 1
  participant js2 as Promise 2
  participant front as Tauri API
  participant back as IPC Handler
  participant handler as Main thread

  autonumber
  js ->> front: invoke 1
  front ->> js1: pending
  activate js1
  front -->> js: Promise 1
  front ->> back: IPC Request 1
  back ->> back: enqueue Request 1
  back ->>+ handler: execute Request 1
  js ->> front: invoke 2
  front ->> js2: pending
  activate js2
  front -->> js: Promise 2
  front ->> back: IPC Request 2
  back ->> back: enqueue Request 2
  handler -->>- back: Response 1
  back -->> front: IPC Response 1
  front ->> js1: settled
  deactivate js1

  back ->>+ handler: execute Request 2
  handler -->>- back: Response 2
  back -->> front: IPC Response 2
  front ->> js2: settled
  deactivate js2

  box transparent Frontend
  participant js
  participant js1
  participant js2
  participant front
  end

  box transparent Backend
  participant back
  participant handler
  end
```
---