package scolarite.Controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import scolarite.Models.AffectationStage;
import scolarite.Services.AffectationStageService;

@RestController
@CrossOrigin("*")
@RequestMapping("/Affectation/Stage")
public class AffectationStageController {

	@Autowired
	AffectationStageService affectationstageservice;
	
	// Add Etudiant
	@PostMapping("/Ajout")
	public AffectationStage Ajout(@RequestBody AffectationStage affectation) {
		return affectationstageservice.Ajout(affectation);
	}
	
	// Get ETudiants
	@GetMapping("/Afficher")
	public List<AffectationStage> ListEtudiants(){
		
		return affectationstageservice.Afficher();
		
	}
}
