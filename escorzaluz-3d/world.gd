extends Node3D
# ESCORZALUZ — © 2026 Minerva Becerril Escorza. Todos los derechos reservados.
var hero: CharacterBody3D
var camera: Camera3D
var gems: Array[MeshInstance3D] = []
var collected := 0
var label: Label
var altar: MeshInstance3D
var yaw := 0.0
var rig: Node3D
var legs: Array[Node3D] = []
var arms: Array[Node3D] = []
var colossi: Array[Node3D] = []
var colossus_arms: Array[Node3D] = []
var awakened := false
var hero_anim: AnimationPlayer
var lion_anim: AnimationPlayer
var lion: Node3D
var lion_legs: Array[Node3D] = []
var bonded := false
var bond_energy := 0.0
var pulse: MeshInstance3D
var pulse_time := 0.0
var clock := 0.0
var restored := false
var english := false
var built: Array[Node3D] = []
var materials := 0
var input_lock := false
var quest_label: Label
var elapsed := 0.0
var difficulty := 0
var required := 8
var build_type := 0
var mission_complete := false
var started := false
var menu: PanelContainer
var menu_title: Label
var start_buttons: Array[Button] = []
var rng := RandomNumberGenerator.new()
func mat(c: Color, glow: float = 0.0) -> StandardMaterial3D:
	var m := StandardMaterial3D.new()
	m.albedo_color = c
	m.roughness = 0.68
	if glow > 0.0:
		m.emission_enabled = true
		m.emission = c
		m.emission_energy_multiplier = glow
	return m
func mesh_at(parent: Node3D, shape: Mesh, p: Vector3, material: Material) -> MeshInstance3D:
	var n := MeshInstance3D.new()
	n.mesh = shape
	n.material_override = material
	parent.add_child(n)
	n.position = p
	return n
func ball(parent: Node3D, p: Vector3, r: float, color: Color, stretch: Vector3 = Vector3.ONE) -> MeshInstance3D:
	var s := SphereMesh.new()
	s.radius = r
	s.height = r * 2
	var n := mesh_at(parent,s,p,mat(color))
	n.scale = stretch
	return n
func box(parent: Node3D,p: Vector3,size: Vector3,color: Color) -> MeshInstance3D:
	var b := BoxMesh.new()
	b.size = size
	return mesh_at(parent,b,p,mat(color))
func crystal(p: Vector3) -> MeshInstance3D:
	var c := PrismMesh.new()
	c.size = Vector3(0.65,1.2,0.65)
	var n := mesh_at(self,c,p,mat(Color("#23e4ff"),1.4))
	return n
func _ready() -> void:
	rng.seed = 1707
	var env := WorldEnvironment.new()
	var e := Environment.new()
	e.background_mode = Environment.BG_SKY
	var sky := Sky.new()
	var sky_mat := ProceduralSkyMaterial.new()
	sky_mat.sky_top_color = Color("#194987")
	sky_mat.sky_horizon_color = Color("#a5d8ed")
	sky_mat.ground_bottom_color = Color("#233a50")
	sky_mat.ground_horizon_color = Color("#a5d8ed")
	sky.sky_material = sky_mat
	e.sky = sky
	e.background_color = Color("#72afdf")
	e.fog_enabled = true
	e.fog_light_color = Color("#7494c7")
	e.fog_density = 0.007
	e.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	e.ambient_light_color = Color("#b8caff")
	e.ambient_light_energy = 0.8
	env.environment = e
	add_child(env)
	var sun := DirectionalLight3D.new()
	add_child(sun)
	sun.rotation_degrees = Vector3(-48,-35,0)
	sun.light_color = Color("#fff1c2")
	sun.light_energy = 1.3
	sun.shadow_enabled = true
	var ground := StaticBody3D.new()
	add_child(ground)
	box(ground,Vector3(0,-0.6,0),Vector3(68,1,68),Color("#466f58"))
	var collision := CollisionShape3D.new()
	var ground_shape := BoxShape3D.new()
	ground_shape.size = Vector3(68,1,68)
	collision.shape = ground_shape
	ground.add_child(collision)
	collision.position.y = -0.6
	for i in range(30):
		var angle := i * TAU / 30.0
		var radius := rng.randf_range(29,34)
		var h := rng.randf_range(5,15)
		var rock := CylinderMesh.new()
		rock.radial_segments = 5
		rock.bottom_radius = rng.randf_range(2,5)
		rock.top_radius = rng.randf_range(0.4,1.8)
		rock.height = h
		var ridge := mesh_at(self,rock,Vector3(cos(angle)*radius,h/2-0.1,sin(angle)*radius),mat(Color("#354353") if i%2==0 else Color("#536575")))
		ridge.rotation.y = angle
		var snow := CylinderMesh.new()
		snow.radial_segments = 5
		snow.top_radius = rock.top_radius
		snow.bottom_radius = lerpf(rock.bottom_radius,rock.top_radius,0.76)
		snow.height = h*0.24
		var peak := mesh_at(self,snow,ridge.position+Vector3(0,h*0.38,0),mat(Color("#e2edf7")))
		peak.rotation.y = angle
	for i in range(18):
		var x := rng.randf_range(-27,27)
		var z := rng.randf_range(-27,27)
		if abs(x)<7 or Vector2(x,z).length()<14: continue
		var h := rng.randf_range(2.5,5.0)
		var trunk := CylinderMesh.new()
		trunk.top_radius = 0.15
		trunk.bottom_radius = 0.28
		trunk.height = h
		mesh_at(self,trunk,Vector3(x,h/2,z),mat(Color("#785a43")))
		for j in range(3):
			var pine := CylinderMesh.new()
			pine.radial_segments = 7
			pine.top_radius = 0.0
			pine.bottom_radius = 1.6-j*0.35
			pine.height = 2.5
			mesh_at(self,pine,Vector3(x,h*0.55+j*0.9,z),mat(Color("#146a67").lightened(j*0.07)))
	for i in range(19):
		var z := 12.0-i*2.0
		box(self,Vector3(0,0.02,z),Vector3(3.5,0.12,1.8),Color("#82908f"))
	for i in range(3):
		longhouse(Vector3(-13.0+i*9.0,0,18))
	# Expedition harbor, outside the walkable terrain.
	box(self,Vector3(0,-0.3,40),Vector3(68,0.25,12),Color("#167ba5"))
	for i in range(8):
		box(self,Vector3(0,0.1,29+i*0.7),Vector3(4,0.2,0.65),Color("#966744"))
	var ship := Node3D.new()
	add_child(ship)
	ship.position = Vector3(7,0.4,39)
	ball(ship,Vector3.ZERO,1.0,Color("#80512f"),Vector3(1.6,0.65,5.0))
	box(ship,Vector3(0,2.3,0),Vector3(0.17,4.5,0.17),Color("#65462e"))
	box(ship,Vector3(0,2.8,0),Vector3(3.2,2.6,0.12),Color("#e3c68e"))
	for i in range(5):
		box(ship,Vector3(0,1.8+i*0.45,-0.08),Vector3(3.22,0.13,0.13),Color("#a13d38"))
	for i in range(12):
		var angle := i*TAU/12
		gems.append(crystal(Vector3(cos(angle)*11,0.9,sin(angle)*11)))
	altar = box(self,Vector3(0,1,-20),Vector3(4,2,4),Color("#53636c"))
	for i in range(4):
		var x := -2.0 if i%2==0 else 2.0
		var z := -22.0 if i<2 else -18.0
		box(self,Vector3(x,2.8,z),Vector3(0.45,5.6,0.45),Color("#71889d"))
	create_colossus(Vector3(-9,0,-23),0.35)
	create_colossus(Vector3(9,0,-23),-0.35)
	var crown := crystal(Vector3(0,4.2,-20))
	crown.scale = Vector3(2,2,2)
	hero = CharacterBody3D.new()
	add_child(hero)
	hero.position = Vector3(0,0.05,0)
	var cs := CollisionShape3D.new()
	var cap := CapsuleShape3D.new()
	cap.radius = 0.38
	cap.height = 1.6
	cs.shape = cap
	hero.add_child(cs)
	cs.position.y = 0.8
	rig = Node3D.new()
	hero.add_child(rig)
	var armor := Color("#a16b35")
	var dark := Color("#293b51")
	var cyan := Color("#36eced")
	var steel := Color("#a4b9c8")
	var skin := Color("#d9a47e")
	box(rig,Vector3(0,0.97,0),Vector3(0.78,0.65,0.48),dark)
	box(rig,Vector3(0,0.78,0),Vector3(0.79,0.16,0.5),armor)
	box(rig,Vector3(0,0.78,-0.27),Vector3(0.18,0.16,0.08),steel)
	var vest := box(rig,Vector3(0,1.04,-0.25),Vector3(0.56,0.42,0.1),armor)
	var clasp := box(rig,Vector3(0,1.12,-0.32),Vector3(0.12,0.12,0.05),cyan)
	clasp.material_override = mat(cyan,1.2)
	ball(rig,Vector3(0,1.5,0),0.31,skin)
	ball(rig,Vector3(0,1.65,0.025),0.34,steel,Vector3(1.1,0.68,1.05))
	box(rig,Vector3(0,1.6,-0.30),Vector3(0.07,0.24,0.07),steel)
	for side in [-1,1]:
		ball(rig,Vector3(side*0.12,1.51,-0.282),0.038,dark)
		ball(rig,Vector3(side*0.26,1.36,-0.08),0.10,Color("#85512d"),Vector3(0.8,1.8,0.9))
	ball(rig,Vector3(0,1.34,-0.22),0.17,Color("#85512d"),Vector3(1.1,0.8,0.8))
	for side in [-1,1]:
		var limb := Node3D.new()
		rig.add_child(limb)
		limb.position = Vector3(side*0.24,0.66,0)
		legs.append(limb)
		box(limb,Vector3(0,-0.22,0),Vector3(0.26,0.44,0.28),dark)
		box(limb,Vector3(0,-0.51,-0.07),Vector3(0.32,0.22,0.48),armor)
		var arm := Node3D.new()
		rig.add_child(arm)
		arm.position = Vector3(side*0.52,1.16,0)
		arms.append(arm)
		ball(arm,Vector3.ZERO,0.22,steel,Vector3(1.1,0.7,1.0))
		box(arm,Vector3(0,-0.27,0),Vector3(0.23,0.42,0.25),dark)
		box(arm,Vector3(0,-0.48,0),Vector3(0.26,0.19,0.27),skin)
	var cape := box(rig,Vector3(0,0.99,0.28),Vector3(0.67,0.85,0.06),Color("#9d294b"))
	cape.rotation_degrees.x = -12
	for side in [-1,1]:
		box(rig,Vector3(side*0.29,1.02,-0.31),Vector3(0.08,0.48,0.06),steel)
	var shield := CylinderMesh.new()
	shield.top_radius = 0.42
	shield.bottom_radius = 0.42
	shield.height = 0.09
	var round_shield := mesh_at(rig,shield,Vector3(0,0.98,0.35),mat(armor))
	round_shield.rotation_degrees.x = 90
	var rim := TorusMesh.new()
	rim.inner_radius = 0.38
	rim.outer_radius = 0.43
	var ring := mesh_at(rig,rim,Vector3(0,0.98,0.41),mat(steel))
	ring.rotation_degrees.x = 90
	for i in range(8):
		var a := i*TAU/8.0
		ball(rig,Vector3(cos(a)*0.34,0.98+sin(a)*0.34,0.41),0.035,steel)
	for side in [-1,1]:
		var stripe := box(rig,Vector3(side*0.13,0.98,0.405),Vector3(0.07,0.43,0.03),Color("#1c777d"))
		stripe.rotation_degrees.z = side*35
	ball(rig,Vector3(0,0.98,0.43),0.13,steel,Vector3(1,1,0.6))
	lion = Node3D.new()
	add_child(lion)
	lion.position = Vector3(3,0,0)
	var gold := Color("#dca344")
	var mane := Color("#9c5926")
	ball(lion,Vector3(0,0.82,0.1),0.48,gold,Vector3(0.88,0.9,1.95))
	ball(lion,Vector3(0,1.02,-0.64),0.57,mane,Vector3(1.0,1.18,0.85))
	for i in range(12):
		var angle := i*TAU/12.0
		ball(lion,Vector3(cos(angle)*0.45,1.04+sin(angle)*0.49,-0.61),0.2,mane.lightened(i%3*0.08),Vector3(0.9,1.45,0.9))
	ball(lion,Vector3(0,1.13,-0.91),0.38,gold)
	ball(lion,Vector3(0,0.99,-1.23),0.22,Color("#f2cf88"),Vector3(1.35,0.7,0.65))
	ball(lion,Vector3(0,1.05,-1.37),0.085,dark,Vector3(1.3,0.7,0.65))
	for side in [-1,1]:
		ball(lion,Vector3(side*0.28,1.45,-0.84),0.13,gold)
		ball(lion,Vector3(side*0.17,1.19,-1.2),0.048,cyan).material_override = mat(cyan,1.2)
		var mark := box(lion,Vector3(side*0.26,1.1,-1.14),Vector3(0.045,0.18,0.045),cyan)
		mark.rotation_degrees.z = side*25
		mark.material_override = mat(cyan,1.0)
		for front in [-1,1]:
			var paw := Node3D.new()
			lion.add_child(paw)
			paw.position = Vector3(side*0.28,0.68,front*0.52)
			lion_legs.append(paw)
			ball(paw,Vector3(0,-0.26,0),0.15,gold,Vector3(0.9,2.1,0.9))
			ball(paw,Vector3(0,-0.59,-0.06),0.15,gold,Vector3(1.2,0.55,1.4))
	var tail := box(lion,Vector3(0,0.92,1.16),Vector3(0.11,0.12,0.75),gold)
	tail.rotation_degrees.x = -30
	ball(lion,Vector3(0,1.08,1.53),0.16,mane)
	# Preserve gameplay nodes; swap only the visual meshes when authored assets exist.
	hero_anim = install_character(rig,"res://assets/viking.glb")
	lion_anim = install_character(lion,"res://assets/runelion.glb")
	var pulse_mesh := TorusMesh.new()
	pulse_mesh.inner_radius = 0.85
	pulse_mesh.outer_radius = 1.0
	pulse = mesh_at(self,pulse_mesh,Vector3.ZERO,mat(cyan,2.0))
	pulse.hide()
	camera = Camera3D.new()
	add_child(camera)
	camera.current = true
	var ui := CanvasLayer.new()
	add_child(ui)
	label = Label.new()
	ui.add_child(label)
	label.position = Vector2(24,24)
	label.add_theme_font_size_override("font_size",24)
	label.add_theme_color_override("font_outline_color",Color("#172039"))
	label.add_theme_constant_override("outline_size",6)
	quest_label = Label.new()
	ui.add_child(quest_label)
	quest_label.position = Vector2(24,120)
	quest_label.add_theme_font_size_override("font_size",20)
	quest_label.add_theme_constant_override("outline_size",5)
	menu = PanelContainer.new()
	ui.add_child(menu)
	menu.position = Vector2(24,195)
	menu.custom_minimum_size = Vector2(420,210)
	var layout := VBoxContainer.new()
	menu.add_child(layout)
	menu_title = Label.new()
	layout.add_child(menu_title)
	for i in range(3):
		var button := Button.new()
		layout.add_child(button)
		button.pressed.connect(start_mission.bind(i))
		start_buttons.append(button)
	update_hud()
func start_mission(level: int) -> void:
	difficulty = level
	required = [8,10,12][level]
	started = true
	menu.hide()
	update_hud()
func update_hud() -> void:
	var heading := "ESCORZALUZ // RISE OF THE RUNELION"
	var status := "Runestones: %d / %d | Materials: %d" if english else "Runas: %d / %d | Materiales: %d"
	var help := "WASD Move • Shift Sprint • Space Jump • B Build • C Change • L Language" if english else "WASD Mover • Shift Correr • Espacio Saltar • B Construir • C Cambiar • L Idioma"
	label.text = heading + "\n" + (status % [collected,required,materials]) + "\n" + help
	if not started:
		menu_title.text = "Choose your challenge" if english else "Elige tu desafío"
		for i in range(3):
			start_buttons[i].text = (["Beginner","Intermediate","Legendary"] if english else ["Principiante","Intermedio","Legendario"])[i]
	var objective := "Gather runestones with your lion. R: Rune Pulse." if english else "Reúne runas con tu león. R: Pulso rúnico."
	if not bonded:
		objective = "Approach the golden lion to form your bond." if english else "Acércate al león dorado para formar el vínculo."
	if bonded and collected >= required:
		objective = "Follow the stone path north to the portal." if english else "Sigue el camino de piedra al norte hasta el portal."
	if restored:
		objective = "Select Refuge with C and build with B to finish the expedition." if english else "Selecciona Refugio con C y construye con B para terminar la expedición."
	if mission_complete:
		objective = "EXPEDITION COMPLETE — the rune colossi have awakened!" if english else "¡EXPEDICIÓN COMPLETADA! Los colosos rúnicos han despertado."
	var building: String = (["Platform","Wall","Refuge"] if english else ["Plataforma","Muro","Refugio"])[build_type]
	quest_label.text = objective + "\n" + ("Build: " if english else "Construcción: ") + building + " (2)" 
func _physics_process(delta: float) -> void:
	if not started: 
		camera.position = Vector3(0,6,9)
		camera.look_at(Vector3(0,1,0))
		return
	elapsed += delta
	if restored and not awakened:
		awakened = true
	for i in range(colossi.size()):
		var titan := colossi[i]
		if awakened:
			var heading_to_hero := hero.position-titan.position
			titan.rotation.y = lerp_angle(titan.rotation.y,atan2(-heading_to_hero.x,-heading_to_hero.z),minf(delta*1.5,1.0))
			colossus_arms[i*2].rotation.x = sin(elapsed*1.6)*0.24
			colossus_arms[i*2+1].rotation.x = -sin(elapsed*1.6)*0.24

	if Input.is_physical_key_pressed(KEY_Q): yaw += delta*1.7
	if Input.is_physical_key_pressed(KEY_E): yaw -= delta*1.7
	var direction := Vector3.ZERO
	if Input.is_physical_key_pressed(KEY_W) or Input.is_physical_key_pressed(KEY_UP): direction.z -= 1
	if Input.is_physical_key_pressed(KEY_S) or Input.is_physical_key_pressed(KEY_DOWN): direction.z += 1
	if Input.is_physical_key_pressed(KEY_A) or Input.is_physical_key_pressed(KEY_LEFT): direction.x -= 1
	if Input.is_physical_key_pressed(KEY_D) or Input.is_physical_key_pressed(KEY_RIGHT): direction.x += 1
	direction = direction.normalized().rotated(Vector3.UP,yaw)
	clock += delta
	var speed := 8.5 if Input.is_physical_key_pressed(KEY_SHIFT) else 5.5
	var vertical := hero.velocity.y - delta*20.0
	if hero.is_on_floor() and Input.is_physical_key_pressed(KEY_SPACE): vertical = 7.0
	hero.velocity = Vector3(direction.x*speed,vertical,direction.z*speed)
	if direction.length()>0.1:
		rig.rotation.y = lerp_angle(rig.rotation.y,atan2(-direction.x,-direction.z),delta*12.0)
	play_motion(hero_anim, direction.length()>0.1)
	for i in range(2):
		var swing := sin(clock*speed*2.0+i*PI)*0.55 if direction.length()>0.1 else 0.0
		legs[i].rotation.x = lerpf(legs[i].rotation.x,swing,delta*12)
		arms[i].rotation.x = -legs[i].rotation.x
	if not bonded and hero.position.distance_to(lion.position)<2.3:
		bonded = true
		update_hud()
	if bonded:
		var goal := hero.position + Vector3(2.1,0,1.5).rotated(Vector3.UP,rig.rotation.y)
		goal.y = 0.0
		var step := goal-lion.position
		if step.length()>0.15:
			lion.rotation.y = lerp_angle(lion.rotation.y,atan2(-step.x,-step.z),minf(delta*8,1.0))
			lion.position = lion.position.move_toward(goal,delta*9)
		play_motion(lion_anim,step.length()>0.25)
		for i in range(4):
			lion_legs[i].rotation.x = sin(clock*10+(i%2)*PI)*0.4 if step.length()>0.25 else 0.0
		bond_energy = minf(100.0,bond_energy+delta*18.0)
	if pulse_time>0:
		pulse_time = maxf(0.0,pulse_time-delta)
		pulse.scale = Vector3.ONE*(1.0+(1.0-pulse_time)*5.0)
		if pulse_time<=0: pulse.hide()
	hero.move_and_slide()
	hero.position.x = clampf(hero.position.x,-31,31)
	hero.position.z = clampf(hero.position.z,-31,31)
	var offset := Vector3(0,5.5,8).rotated(Vector3.UP,yaw)
	camera.position = camera.position.lerp(hero.position+offset,1.0-exp(-delta*7))
	camera.look_at(hero.position+Vector3(0,1.1,0))
	for gem in gems.duplicate():
		gem.rotate_y(delta)
		if hero.position.distance_to(gem.position)<1.6:
			gems.erase(gem)
			gem.queue_free()
			collected += 1
			materials += 2
			update_hud()
	if bonded and not restored and collected >= required and hero.position.distance_to(Vector3(0,0,-20))<4:
		restored = true
		altar.material_override = mat(Color("#ffe08a"),1.5)
		update_hud()

func _unhandled_key_input(event: InputEvent) -> void:
	if not event is InputEventKey or not event.pressed or event.echo: return
	if event.physical_keycode == KEY_L:
		english = not english
		update_hud()
	if event.physical_keycode == KEY_R and bonded and bond_energy >= 100.0:
		bond_energy = 0.0
		pulse.position = Vector3(hero.position.x,0.12,hero.position.z)
		pulse.scale = Vector3.ONE
		pulse_time = 1.0
		pulse.show()
		for gem in gems.duplicate():
			if hero.position.distance_to(gem.position)<5.0:
				gems.erase(gem)
				gem.queue_free()
				collected += 1
				materials += 2
		update_hud()
	if event.physical_keycode == KEY_C:
		build_type = (build_type+1)%3
		update_hud()
	if event.physical_keycode == KEY_B and materials >= 2 and started:
		var target := hero.position + Vector3(0,0,-2).rotated(Vector3.UP,rig.rotation.y)
		target.y = 0.5
		if abs(target.x)>30 or abs(target.z)>30: return
		if build_type == 2:
			target.y = 0
			longhouse(target)
			if restored: mission_complete = true
		else:
			var size := Vector3(1.6,0.5,1.6) if build_type == 0 else Vector3(1.6,2.0,0.3)
			target.y = size.y/2
			var platform := box(self,target,size,Color("#906342"))
			built.append(platform)
		materials -= 2
		update_hud()

func longhouse(p: Vector3) -> void:
	var house := Node3D.new()
	add_child(house)
	house.position = p
	box(house,Vector3(0,1.3,0),Vector3(4.5,2.6,5.4),Color("#906342"))
	for side in [-1,1]:
		var roof := box(house,Vector3(side*1.17,3.1,0),Vector3(3.0,0.24,6),Color("#314f61"))
		roof.rotation_degrees.z = side*-35
		box(house,Vector3(side*1.8,1.4,-2.72),Vector3(0.24,2.8,0.24),Color("#533a2c"))
	box(house,Vector3(0,0.9,-2.75),Vector3(0.95,1.8,0.12),Color("#40312b"))
	for side in [-1,1]:
		var window := box(house,Vector3(side*1.4,1.6,-2.77),Vector3(0.6,0.55,0.08),Color("#ffb855"))
		window.material_override = mat(Color("#ffb855"),0.8)

# Original rune-powered sentinels: preview of the Eternal Ruins.
func create_colossus(p: Vector3, facing: float) -> void:
	var titan := Node3D.new()
	add_child(titan)
	titan.position = p
	titan.rotation.y = facing
	colossi.append(titan)
	var metal := Color("#455b79")
	var trim := Color("#d5a454")
	var dark_metal := Color("#202e43")
	var rune := Color("#25ceff")
	for side in [-1,1]:
		box(titan,Vector3(side*1.05,0.42,-0.28),Vector3(1.5,0.85,2.15),dark_metal)
		box(titan,Vector3(side*1.05,1.9,0),Vector3(1.25,2.5,1.3),metal)
		box(titan,Vector3(side*1.05,2.8,-0.71),Vector3(0.85,0.7,0.18),trim)
		ball(titan,Vector3(side*1.05,3.2,0),0.68,dark_metal)
	box(titan,Vector3(0,3.7,0),Vector3(3.5,1.4,1.9),dark_metal)
	box(titan,Vector3(0,5.15,0),Vector3(4.3,2.0,2.2),metal)
	box(titan,Vector3(0,5.2,-1.15),Vector3(2.6,1.5,0.16),trim)
	var core := PrismMesh.new()
	core.size = Vector3(0.95,1.25,0.28)
	mesh_at(titan,core,Vector3(0,5.25,-1.3),mat(rune,2.0))
	box(titan,Vector3(0,6.85,0),Vector3(1.55,1.35,1.45),metal)
	box(titan,Vector3(0,6.8,-0.77),Vector3(1.2,0.45,0.13),dark_metal)
	for side in [-1,1]:
		box(titan,Vector3(side*0.32,6.85,-0.85),Vector3(0.36,0.13,0.12),rune).material_override = mat(rune,2.0)
		var arm := Node3D.new()
		titan.add_child(arm)
		arm.position = Vector3(side*2.6,5.75,0)
		colossus_arms.append(arm)
		ball(arm,Vector3.ZERO,0.96,metal,Vector3(1.1,0.8,1.15))
		box(arm,Vector3(0,-1.15,0),Vector3(1.05,1.6,1.1),dark_metal)
		box(arm,Vector3(0,-2.2,0),Vector3(1.45,1.5,1.5),metal)
		box(arm,Vector3(0,-2.2,-0.78),Vector3(0.25,0.9,0.08),rune).material_override = mat(rune,1.5)
		ball(arm,Vector3(0,-3.05,0),0.64,trim,Vector3(1.0,1.0,0.8))

# GLB visual assets: origin at feet, forward -Z, meters, embedded textures.
# Keep fallback geometry until a validated imported asset is available.
func install_character(parent: Node3D, path: String) -> AnimationPlayer:
	if not ResourceLoader.exists(path):
		return null
	var scene := load(path) as PackedScene
	if scene == null:
		return null
	var model := scene.instantiate() as Node3D
	if model == null:
		return null
	for child in parent.get_children():
		if child is Node3D:
			child.hide()
	parent.add_child(model)
	return locate_animation_player(model)

func locate_animation_player(node: Node) -> AnimationPlayer:
	if node is AnimationPlayer:
		return node as AnimationPlayer
	for child in node.get_children():
		var found := locate_animation_player(child)
		if found != null:
			return found
	return null

func play_motion(player: AnimationPlayer, moving: bool) -> void:
	if player == null:
		return
	var clip := "Walk" if moving else "Idle"
	if player.has_animation(clip) and player.current_animation != clip:
		player.play(clip,0.2)
