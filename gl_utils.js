// WebGL Utility
// Javascript closure class that intializes context and creates program in the
// context.  Javascript analog to the glslUtility class that you are used to
// seeing in the CUDA assignments.
// University of Pennsylvania (c) 2014

(function (exports) {
	"use strict";

	exports = exports || window;

	///////////////////////////////////////////////////////////////////////////
	// Shim from http://paulirish.com/2011/requestanimationframe-for-smart-animating/

	exports.requestAnimFrame =
		window.requestAnimationFrame ||
		window.webkitRequestAnimationFrame ||
		window.mozRequestAnimationFrame ||
		window.msRequestAnimationFrame ||
		function (callback) {
			window.setTimeout(callback, 1000 / 60);
		};

	exports.createWebGLContext = function (canvas, message) {
		if (!window.WebGL2RenderingContext) {
			message.innerText = "This demo requires WebGL 2.0. Visit http://get.webgl.org/.";
			return undefined;
		}

		const context = canvas.getContext("webgl2", {
			alpha: false,
			antialias: false,
			depth: false,
			stencil: false,
			preserveDrawingBuffer: true
		});

		if (!context && message) {
			message.innerText = "The browser supports WebGL, but initialization failed.";
		}

		return context;
	};

	// LOOK : Create program from the vertex and fragment shaders passed in
	exports.createProgram = function (context, vertexShaderSource, fragmentShaderSource, message) {
		const program = context.createProgram();
		const vs = context.createShader(context.VERTEX_SHADER);
		const fs = context.createShader(context.FRAGMENT_SHADER);

		context.attachShader(program, vs);
		context.attachShader(program, fs);

		context.shaderSource(vs, vertexShaderSource);
		context.compileShader(vs);
		if (!context.getShaderParameter(vs, context.COMPILE_STATUS)) {
			const log = context.getShaderInfoLog(vs);
			if (message) message.innerText += log + "\n";
			context.deleteProgram(program);
			return;
		}

		context.shaderSource(fs, fragmentShaderSource);
		context.compileShader(fs);
		if (!context.getShaderParameter(fs, context.COMPILE_STATUS)) {
			const log = context.getShaderInfoLog(fs);
			if (message) message.innerText += log + "\n";
			context.deleteProgram(program);
			return;
		}

		context.linkProgram(program);
		if (!context.getProgramParameter(program, context.LINK_STATUS)) {
			const log = context.getProgramInfoLog(program);
			if (message) message.innerText += log + "\n";
			context.deleteProgram(program);
			return;
		}

		context.deleteShader(vs);
		context.deleteShader(fs);
		return program;
	};

}());
