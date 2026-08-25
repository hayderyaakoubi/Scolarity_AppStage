package scolarite.Services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import scolarite.Models.AffectationStage;
import scolarite.Repositories.AffectationStageRepositorie;

@Service
@Transactional
public class AffectationStageService {
	@Autowired
	AffectationStageRepositorie stagerepositorie;
	
	
	public AffectationStage Ajout(AffectationStage stage) {
		return stagerepositorie.save(stage);
	}
	
	
		public List<AffectationStage> Afficher() {
			return (List<AffectationStage>) stagerepositorie.findAll();
		}

}
