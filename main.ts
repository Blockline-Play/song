basic.forever(function () {
    music.play(music.stringPlayable("F A G G F G F E ", 120), music.PlaybackMode.UntilDone)
    music.play(music.stringPlayable("D - E F E F G F ", 120), music.PlaybackMode.UntilDone)
    music.play(music.stringPlayable("F E F - F G A G ", 120), music.PlaybackMode.UntilDone)
})
