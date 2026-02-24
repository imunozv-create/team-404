namespace SpriteKind {
    export const Help = SpriteKind.create()
}
controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    if (MC.isHittingTile(CollisionDirection.Bottom)) {
        // Impulso hacia arriba
        MC.vy = 0 - Math.sqrt(2 * (gravedad * huhuk))
    }
})
sprites.onOverlap(SpriteKind.Help, SpriteKind.Player, function (sprite, otherSprite) {
    pause(2000)
    Help_1.sayText("Necesito comida", 2500, true)
    pause(2000)
    game.splash("Presiona *Espacio*")
    tiles.setCurrentTilemap(tilemap`nivel0`)
    MC = sprites.create(img`
        . . . . f f f f f f f . . . . 
        . . . f e e e e e e e f . . . 
        . . f e e e e e e e e e f . . 
        . . f e e d d d e e e d f . . 
        . . f e d d d d d d d d f . . 
        . . f d d d d d d d d d f . . 
        . . f d d f d d d f d d f . . 
        . . f d d f d d d f d d f . . 
        . . f d d d d d d d d d f . . 
        . . f d d d d d d d d d f . . 
        . . . f d d d d d d d f . . . 
        . . f 6 f f f f f f f 6 f . . 
        . f d f 9 9 6 d 6 9 9 f d f . 
        f d d d f 9 9 6 9 9 f d d d f 
        . f d d f 9 9 9 9 9 f d d f . 
        . . f f 9 9 9 9 9 9 9 f f . . 
        . . . f 9 9 9 9 9 9 9 f . . . 
        . . . f b b f f f b b f . . . 
        . . f e e f . . . f e e f . . 
        . f e e e f . . . f e e e f . 
        `, SpriteKind.Player)
    MC.setPosition(10, 97)
    gravedad = 500
    movespeed = 100
    huhuk = 33
    scene.cameraFollowSprite(MC)
    MC.ay = gravedad
    MC.setVelocity(100, 0)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`miMosaico1`, function (sprite, location) {
    if (true) {
        for (let index = 0; index < 1; index++) {
            MC.sayText("¿Cómo te puedo ayudar?", 2000, true)
        }
    }
})
let huhuk = 0
let movespeed = 0
let gravedad = 0
let MC: Sprite = null
let Help_1: Sprite = null
game.splash("Eres el gobierno, vas a ayudar a tus ciudadanos, presiona A ")
tiles.setCurrentTilemap(tilemap`nivel1`)
Help_1 = sprites.create(img`
    . . . . . . f f f f f . . . . . 
    . . . . . f f f f f f f . . . . 
    . . . . . f f f f f f f . . . . 
    . . . . . f f f f f f f . . . . 
    . . . . . f f f f f f f . . . . 
    . . . . . . f f f f f . . . . . 
    . . . . . . . . . . . . . . . . 
    . . f f f f f f f f f f f f . . 
    . f f f f f f f f f f f f f f . 
    f f f f f f f f f f f f f f f f 
    f f f . f f f f f f f f . f f f 
    f f f . f f f f f f f f . f f f 
    f f f . f f f f f f f f . f f f 
    f f f . f f f f f f f f . f f f 
    f f f . f f f f f f f f . f f f 
    . f f . f f f f f f f f . f f . 
    `, SpriteKind.Help)
MC = sprites.create(img`
    . . . . f f f f f f f . . . . 
    . . . f e e e e e e e f . . . 
    . . f e e e e e e e e e f . . 
    . . f e e d d d e e e d f . . 
    . . f e d d d d d d d d f . . 
    . . f d d d d d d d d d f . . 
    . . f d d f d d d f d d f . . 
    . . f d d f d d d f d d f . . 
    . . f d d d d d d d d d f . . 
    . . f d d d d d d d d d f . . 
    . . . f d d d d d d d f . . . 
    . . f 6 f f f f f f f 6 f . . 
    . f d f 9 9 6 d 6 9 9 f d f . 
    f d d d f 9 9 6 9 9 f d d d f 
    . f d d f 9 9 9 9 9 f d d f . 
    . . f f 9 9 9 9 9 9 9 f f . . 
    . . . f 9 9 9 9 9 9 9 f . . . 
    . . . f b b f f f b b f . . . 
    . . f e e f . . . f e e f . . 
    . f e e e f . . . f e e e f . 
    `, SpriteKind.Player)
controller.moveSprite(MC)
tiles.placeOnRandomTile(Help_1, assets.tile`miMosaico1`)
tiles.placeOnRandomTile(MC, sprites.castle.rock2)
scene.cameraFollowSprite(MC)
gravedad = 500
movespeed = 100
huhuk = 33
