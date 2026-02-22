console.log('HELLO_FROM_SCRIPT_JS')
document.addEventListener("DOMContentLoaded", () => {
  function getRandomArbitrary(min, max) {
    return Math.floor(Math.random() * (max - min) + min)
  }

  function componentToHex(c) {
    var hex = c.toString(16)
    return hex.length == 1 ? "0" + hex : hex
  }

  function rgbToHex(rgb) {
    return "#" + componentToHex(rgb[0]) + componentToHex(rgb[1]) + componentToHex(rgb[2])
  }

  function getrgb() {
    return [
      getRandomArbitrary(0, 256),
      getRandomArbitrary(0, 256),
      getRandomArbitrary(0, 256)
    ]
  }

  function changet1elements(element1, element2, rgb) {
    element1.style.background = `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`
    console.log(rgb)
    element2.textContent = rgbToHex(rgb)
  }

  let t1bt = document.querySelector("[data-js='t1-btn']")
  let t1tx = document.querySelector("[data-js='t1-hex']")
  t1bt.addEventListener('click', () => { changet1elements(t1bt, t1tx, getrgb()) })

  let t2tex = document.querySelector("[data-js='t2-input']")
  let t2count = document.querySelector("[data-js='t2-count']")
  t2tex.addEventListener('input', () => {t2count.textContent = t2tex.value.length})


let t3tex = document.querySelector("[data-js='t3-input']")
let t3bt = document.querySelector("[data-js='t3-add']")
let t3list = document.querySelector("[data-js='t3-list']")

t3bt.addEventListener('click', () => {
  let text = t3tex.value
  if (!text) return
  let li = document.createElement('li')
  li.textContent = text
  t3list.append(li)
  t3tex.value = ""
})


let t4minus = document.querySelector("[data-js='t4-minus']")
let t4plus = document.querySelector("[data-js='t4-plus']")
let t4reset = document.querySelector("[data-js='t4-reset']")
let t4text = document.querySelector("[data-js='t4-out']")
let count = 0

t4minus.addEventListener('click', () => {
  count -= 1
  t4text.textContent = `${count}`
})
t4plus.addEventListener('click', () => {
  count += 1
  t4text.textContent = `${count}`
})
t4reset.addEventListener('click', () => {
  count = 0
  t4text.textContent = `${count}`
})


let t5open = document.querySelector("[data-js='t5-open']")
let t5modal = document.querySelector("[data-js='t5-modal']")
let t5close = document.querySelector("[data-js='t5-close']")
let t5backdrop = document.querySelector("[data-js='t5-backdrop']")

t5open.addEventListener('click', () => {t5modal.hidden = false})
t5close.addEventListener('click', () => {t5modal.hidden = true})
t5backdrop.addEventListener('click', () => {t5modal.hidden = true})
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    t5modal.hidden = true
  }
})


let t6tabs = document.querySelector('[data-js="t6-tabs"]')
let t6tabA = t6tabs.querySelector('[data-tab="a"]')
let t6tabB = t6tabs.querySelector('[data-tab="b"]')
let t6tabC = t6tabs.querySelector('[data-tab="c"]')
let t6paneA = t6tabs.querySelector('[data-pane="a"]')
let t6paneB = t6tabs.querySelector('[data-pane="b"]')
let t6paneC = t6tabs.querySelector('[data-pane="c"]')

t6tabA.addEventListener('click', () => {
  t6tabA.classList.add('is-active')
  t6tabB.classList.remove('is-active')
  t6tabC.classList.remove('is-active')
  t6paneA.classList.add('is-active')
  t6paneB.classList.remove('is-active')
  t6paneC.classList.remove('is-active')
})
t6tabB.addEventListener('click', () => {
  t6tabA.classList.remove('is-active')
  t6tabB.classList.add('is-active')
  t6tabC.classList.remove('is-active')
  t6paneA.classList.remove('is-active')
  t6paneB.classList.add('is-active')
  t6paneC.classList.remove('is-active')
})
t6tabC.addEventListener('click', () => {
  t6tabA.classList.remove('is-active')
  t6tabB.classList.remove('is-active')
  t6tabC.classList.add('is-active')
  t6paneA.classList.remove('is-active')
  t6paneB.classList.remove('is-active')
  t6paneC.classList.add('is-active')
})



let t7input = document.querySelector("[data-js='t7-input']")
let t7btn = document.querySelector("[data-js='t7-run']")
let t7out = document.querySelector("[data-js='t7-out']")
let str = ""
t7btn.addEventListener('click', () => {
  str = t7input.value
  t7input.value = ""
  t7out.textContent = str.split('').reverse().join('')
})


let t8a = document.querySelector("[data-js='t8-a']")
let t8b = document.querySelector("[data-js='t8-b']")
let t8add = document.querySelector("[data-js='t8-add']")
let t8mul = document.querySelector("[data-js='t8-mul']")
let t8out = document.querySelector("[data-js='t8-out']")

function getNums() {
  let a = parseFloat(t8a.value)
  let b = parseFloat(t8b.value)
  return { a, b }
}

t8add.addEventListener('click', () => {
  let { a, b } = getNums()
  if (Number.isNaN(a) || Number.isNaN(b)) {
    t8out.textContent = 'NaN'
  } else {
    t8out.textContent = `${a+b}`
  }
  t8a.value = ''
  t8b.value = ''
})

t8mul.addEventListener('click', () => {
  let { a, b } = getNums()
  if (Number.isNaN(a) || Number.isNaN(b)) {
    t8out.textContent = 'NaN'
  } else {
    t8out.textContent = `${a*b}`
  }
  t8a.value = ''
  t8b.value = ''
})


let t9btn = document.querySelector("[data-js='t9-toggle']")
let t9text = document.querySelector("[data-js='t9-text']")

t9btn.addEventListener('click', () => {
  let isHidden = t9text.hidden
  t9text.hidden = !isHidden
  if (isHidden) {
    t9btn.textContent = 'Скрыть'
  } else {
    t9btn.textContent = 'Показать'
  }
})


let t10range = document.querySelector("[data-js='t10-range']")
let t10out = document.querySelector("[data-js='t10-out']")
let t10box = document.querySelector("[data-js='t10-box']")

t10range.addEventListener('input', () => {
  let size = t10range.value
  t10out.textContent = `${size}px`
  t10box.style.width = `${size}px`
  t10box.style.height = `${size}px`
})


let t11seconds = document.querySelector("[data-js='t11-seconds']")
let t11start = document.querySelector("[data-js='t11-start']")
let t11stop = document.querySelector("[data-js='t11-stop']")
let t11out = document.querySelector("[data-js='t11-out']")
let t11timerId = null
let t11count = 0

t11start.addEventListener('click', () => {
  if (t11timerId !== null) return
  let sec = parseInt(t11seconds.value)
  if (Number.isNaN(sec)) {
    t11out.textContent = 'NaN'
    return
  }
  t11count = sec
  t11out.textContent = `${t11count}`
  t11timerId = setInterval(() => {
    t11count -= 1
    t11out.textContent = `${t11count}`
    if (t11count <= 0) {
      clearInterval(t11timerId)
      t11timerId = null
      t11out.textContent = "-"
    }
  }, 1000)
})

t11stop.addEventListener('click', () => {
  if (t11timerId !== null) {
    clearInterval(t11timerId)
    t11timerId = null
    t11out.textContent = "-"
  }
})


let t12plus  = document.querySelector("[data-js='t12-plus']")
let t12label = document.querySelector("[data-js='t12-label']")
let t12bar   = document.querySelector("[data-js='t12-bar']")
let t12value = 0

t12plus.addEventListener('click', () => {
  if (t12value >= 100) return
  t12value += 10
  t12label.textContent = `${t12value}%`
  t12bar.style.width = `${t12value}%`
})


let t13input = document.querySelector("[data-js='t13-input']")
let t13out   = document.querySelector("[data-js='t13-out']")

document.addEventListener('keydown', (e) => {
  // Ctrl+L — очистить поле
  if (e.ctrlKey && e.key === 'k') {
    e.preventDefault()
    t13input.value = ""
    t13out.textContent = "Нажата клавиша: Ctrl+K"
  }

  // Escape — снять фокус с поля
  if (e.key === 'Escape') {
      t13input.blur()
      t13out.textContent = "Нажата клавиша: Escape (фокус снят)"
  }
})


let t14btn = document.querySelector("[data-js='t14-next']")
let t14out = document.querySelector("[data-js='t14-out']")
let t14quotes = ["Одна ошибка и ты ошибся", "Хорошо иметь лучшую подругу", "Не бойся когда ты один, бойся когда ты два", "Самый сильный класс - крестьянин с копьем", "Кто это прочитает тот Матвей"]

t14btn.addEventListener('click', () => {
  let index = Math.floor(Math.random() * t14quotes.length)
  t14out.textContent = t14quotes[index]
})


let t15area   = document.querySelector("[data-js='t15-area']")
let t15item   = document.querySelector("[data-js='t15-item']")
let t15coords = document.querySelector("[data-js='t15-coords']")
let t15isDragging = false
let t15shiftX = 0
let t15shiftY = 0


function moveAt(pageX, pageY, areaRect) {
  let x = pageX - areaRect.left - window.pageXOffset - t15shiftX
  let y = pageY - areaRect.top - window.pageYOffset - t15shiftY

  if (x < 0) x = 0
  if (y < 0) y = 0
  if (x > areaRect.width - t15item.offsetWidth) {
    x = areaRect.width - t15item.offsetWidth
  }
  if (y > areaRect.height - t15item.offsetHeight) {
    y = areaRect.height - t15item.offsetHeight
  }

  t15item.style.left = `${x}px`
  t15item.style.top  = `${y}px`

  t15coords.textContent = `x: ${Math.round(x)}, y: ${Math.round(y)}`
}

t15item.addEventListener('mousedown', (e) => {
  t15isDragging = true
  let rect = t15item.getBoundingClientRect()
  let areaRect = t15area.getBoundingClientRect()
  t15shiftX = e.clientX - rect.left
  t15shiftY = e.clientY - rect.top
  t15item.style.position = 'absolute'
})
document.addEventListener('mousemove', (e) => {
  if (!t15isDragging) return
  let areaRect = t15area.getBoundingClientRect()
  moveAt(e.pageX, e.pageY, areaRect)
})
document.addEventListener('mouseup', () => {
  if (!t15isDragging) return
  t15isDragging = false
})


let t16btn = document.querySelector("[data-js='t16-animate']")
let t16box = document.querySelector("[data-js='t16-box']")

t16btn.addEventListener('click', () => {
  t16box.classList.add('is-bouncing')
})


function spawnBlock(area, x, y) {
  let block = document.createElement('div')
  block.style.position = 'absolute'
  block.style.width = '100px'
  block.style.height = '100px'
  block.style.background = '#111'
  block.style.left = `${x}px`
  block.style.top = `${y}px`
  area.append(block)
  return block
}

function moveBlockLeft(block, x, onExitLeft) {
  function step() {
    x -= 2
    block.style.left = `${x}px`
    if (x + 100 < 0) {
      if (typeof onExitLeft === 'function') {
        onExitLeft(block)
      } else {
        block.remove()
      }
      return
    }
    requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}


let t17area = document.querySelector("[data-js='t17-area']")

setInterval(() => {
  let areaRect = t17area.getBoundingClientRect()
  let x = Math.floor(Math.random() * (areaRect.width - 100))
  let y = Math.floor(Math.random() * (areaRect.height - 100))
  spawnBlock(t17area, x, y)
}, 1000)


let t18area = document.querySelector("[data-js='t18-area']")

setInterval(() => {
  let areaRect = t18area.getBoundingClientRect()
  let x = areaRect.width
  let y = (areaRect.height - 100) / 2
  let block = spawnBlock(t18area, x, y)
  moveBlockLeft(block, x)
}, 1000)


let t19area = document.querySelector("[data-js='t19-area']")

setInterval(() => {
  let areaRect = t19area.getBoundingClientRect()
  let x = areaRect.width
  let y = Math.floor(Math.random() * (areaRect.height - 100))
  let block = spawnBlock(t19area, x, y)
  moveBlockLeft(block, x)
}, 1000)


let t20area    = document.querySelector("[data-js='t20-area']")
let t20scoreEl = document.querySelector("[data-js='t20-score']")
let t20score   = 0

setInterval(() => {
  let areaRect = t20area.getBoundingClientRect()
  let x = areaRect.width
  let y = Math.floor(Math.random() * (areaRect.height - 100))
  let block = spawnBlock(t20area, x, y)
  block.addEventListener('click', () => {
    t20score += 1
    t20scoreEl.textContent = `${t20score}`
    block.remove()
  })
  moveBlockLeft(block, x)
}, 1000)


let t21area     = document.querySelector("[data-js='t21-area']")
let t21scoreEl  = document.querySelector("[data-js='t21-score']")
let t21livesEl  = document.querySelector("[data-js='t21-lives']")
let t21gameOver = document.querySelector("[data-js='t21-game-over']")
let t21restart  = document.querySelector("[data-js='t21-restart']")

let t21score    = 0
let t21lives    = 3
let t21spawnId  = null
let t21gameOverFlag = false


function startGame21() {
  t21score = 0
  t21lives = 3
  t21gameOverFlag = false

  t21scoreEl.textContent = `${t21score}`
  t21livesEl.textContent = `${t21lives}`

  t21gameOver.hidden = true

  let blocks = t21area.querySelectorAll('.target-block')
  blocks.forEach((block) => {
    block.remove()
  })

  startSpawning21()
}


function endGame21() {
  t21gameOverFlag = true
  stopSpawning21()
  t21gameOver.hidden = false
}


function startSpawning21() {
  if (t21spawnId !== null) return
  t21spawnId = setInterval(() => {
    if (t21gameOverFlag) return
    let areaRect = t21area.getBoundingClientRect()
    let x = areaRect.width
    let y = Math.floor(Math.random() * (areaRect.height - 100))
    let block = spawnBlock(t21area, x, y)
    block.classList.add('target-block')
    block.isDead = false
    block.addEventListener('click', () => {
      if (t21gameOverFlag) return
      if (block.isDead) return

      block.isDead = true
      t21score += 1
      t21scoreEl.textContent = `${t21score}`
      block.remove()
    })
    function step() {
      if (t21gameOverFlag) {
        block.remove()
        return
      }
      if (block.isDead) return
      x -= 2
      block.style.left = `${x}px`
      if (x + 100 < 0) {
        block.isDead = true
        block.remove()
        t21lives -= 1
        t21livesEl.textContent = `${t21lives}`
        if (t21lives <= 0) {
          endGame21()
        }
        return
      }
      requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, 1000)
}


function stopSpawning21() {
  if (t21spawnId !== null) {
    clearInterval(t21spawnId)
    t21spawnId = null
  }
}


t21restart.addEventListener('click', () => {
  startGame21()
})

startGame21()

  enableTooltips()
})
