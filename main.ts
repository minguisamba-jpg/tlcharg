player.onChat("run", function () {
    mobs.spawn(CHICKEN, pos(0, 0, 0))
    agent.teleportToPlayer()
})
player.onTravelled(WALK, function () {
	
})
player.onItemInteracted(IRON_SHOVEL, function () {
    player.teleport(world(IRON_SHOVEL, 0, 0))
    player.say(":)")
})
loops.forever(function () {
    mode_dragon_ball += 1
})
let mode_dragon_ball = 0
agent.teleport(posCamera(0, 0, 0), WEST)
agent.teleportToPlayer()
gameplay.title(mobs.target(NEAREST_PLAYER), "", "")
gameplay.setWeather(CLEAR)
gameplay.setDifficulty(HARD)
gameplay.setDifficulty(NORMAL)
gameplay.setDifficulty(EASY)
gameplay.setDifficulty(PEACEFUL)
gameplay.setGameMode(
SURVIVAL,
mobs.target(NEAREST_PLAYER)
)
gameplay.setGameMode(
CREATIVE,
mobs.target(NEAREST_PLAYER)
)
gameplay.setGameMode(
ADVENTURE,
mobs.target(NEAREST_PLAYER)
)
gameplay.xp(10, mobs.target(NEAREST_PLAYER))
gameplay.toggleDownfall()
gameplay.timeAdd(100)
mode_dragon_ball += mode_dragon_ball
mode_dragon_ball = mode_dragon_ball
blocks.print(
"HELLO",
GRASS,
pos(mobs.monster(IRON_GOLEM), CHICKEN, 0),
WEST
)
blocks.fill(
GRASS,
pos(0, 0, 0),
pos(0, 0, 0),
FillOperation.Replace
)
