package scolarite.Controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import scolarite.Models.ConventionStage;
import scolarite.Models.DemandeStage;
import scolarite.Models.Etudiants;
import scolarite.Services.ConventionStageService;

@RestController
@CrossOrigin("*")
@RequestMapping("/Convention/Stage")
public class ConventionStageController {

	@Autowired
	ConventionStageService conventionstageservice;
	
	// Add Etudiant
	@PostMapping("/Ajout")
	public ConventionStage Ajout(@RequestBody ConventionStage convention) {
		return conventionstageservice.Ajout(convention);
	}
	
	// Get ETudiants
	@GetMapping("/Afficher")
	public List<ConventionStage> ListEtudiants(){
		
		return conventionstageservice.Afficher();
		
	}
	
	@GetMapping("/VerifConvention/{idEtudiant}")
	public ConventionStage VerifConventionByEtudiant(@PathVariable("idEtudiant") Etudiants etudiant){
		
		return conventionstageservice.VerifConventionByEtudiant(etudiant);
		
	}
}
